// Exercita os fluxos de aluno e professor com banco e navegador reais.
import { randomUUID } from "node:crypto";
import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

// Entra pela tela de login com uma conta fictícia da composição de testes.
async function login(page, path, role) {
  await page.goto(path);
  if (role === "professor") await page.getByRole("button", { name: "Usar perfil de professor" }).click();
  await page.getByLabel("E-mail institucional").fill(`${role}@sincro.test`);
  await page.getByLabel("Senha", { exact: true }).fill("sincro-demo");
  await page.getByRole("button", { name: `Entrar como ${role}` }).click();
  await expect(page).toHaveURL(role === "professor" ? /painel-professor$/ : /home$/);
}

test("E02: recarga preserva a sessão e logout fecha a rota privada", async ({ page }) => {
  await login(page, "/Sincro/login", "aluno");
  await page.route(/\/api\/classes$/, (route) => route.fulfill({ status: 503, json: { code: "UNAVAILABLE" } }), { times: 1 });
  await page.reload();
  await expect(page).toHaveURL(/home$/);
  await expect(page.getByRole("alert")).toContainText("Não foi possível carregar as turmas");
  await page.getByRole("button", { name: "Tentar novamente" }).click();
  await expect(page.getByRole("heading", { name: /Minhas turmas|Olá, Marina/ }).first()).toBeVisible();
  await page.getByRole("button", { name: "Sair", exact: true }).last().click();
  await expect(page).toHaveURL(/login$/);
  await page.goto("/Sincro/agenda");
  await expect(page).toHaveURL(/login$/);
});

test("E03/E19: validação de login, sessão expirada e recuperação", async ({ page }) => {
  await page.route("**/api/auth/session", (route) => route.fulfill({
    status: 401, json: { code: "SESSION_EXPIRED" },
  }), { times: 1 });
  await page.goto("/Sincro/agenda");
  await expect(page.getByText("Sua sessão expirou. Entre novamente.")).toBeVisible();
  await page.getByRole("button", { name: "Entrar como aluno", exact: true }).click();
  await expect(page.getByLabel("E-mail institucional")).toBeFocused();
  await page.route("**/api/auth/login", (route) => route.fulfill({
    status: 401, json: { code: "INVALID_CREDENTIALS" },
  }), { times: 1 });
  await page.getByLabel("E-mail institucional").fill("aluno@sincro.test");
  await page.getByLabel("Senha", { exact: true }).fill("invalida");
  await page.getByRole("button", { name: "Entrar como aluno", exact: true }).click();
  await expect(page.getByRole("alert")).toBeVisible();
  await expect(page.getByLabel("E-mail institucional")).toHaveValue("aluno@sincro.test");
  await expect(page.getByRole("button", { name: "Entrar como aluno", exact: true })).toBeEnabled();
});

test("E04/E05/E09/E11/E13–E17: publicação, ingresso e entrega entre sessões", async ({ page, browser, baseURL }) => {
  const name = `Turma ${randomUUID().slice(0, 8)}`;
  await login(page, "/Sincro/login", "professor");
  await page.getByRole("button", { name: "Criar turma", exact: true }).first().click();
  await page.getByLabel("Nome da turma").fill(name);
  await page.getByRole("dialog").getByRole("button", { name: "Criar turma", exact: true }).click();
  await expect(page.getByRole("heading", { name: "Turma criada" })).toBeVisible();
  await page.keyboard.press("Escape");
  const code = await page.locator(".sc-class-code strong").innerText();
  await page.getByRole("link", { name: "Nova atividade" }).click();
  await page.getByLabel("Título", { exact: true }).fill("Projeto integrador");
  await page.getByLabel("Instruções", { exact: true }).fill("Envie um parágrafo.");
  await page.getByLabel("Data de entrega", { exact: true }).fill("2020-01-01");
  await page.getByLabel("Horário de entrega", { exact: true }).fill("23:30");
  await page.getByRole("button", { name: "Publicar atividade" }).click();
  await expect(page.getByRole("heading", { name, exact: true })).toBeVisible();
  await page.getByRole("navigation", { name: "Menu principal" }).getByRole("link", { name: "Atividades" }).click();
  await page.getByRole("combobox", { name: "Turma", exact: true }).selectOption({ label: name });
  await page.getByRole("link", { name: /Projeto integrador/ }).click();
  await expect(page.getByText("Esta turma ainda não tem alunos")).toBeVisible();
  await page.context().grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.getByRole("button", { name: "Copiar código" }).click();
  await expect(page.getByText("Código copiado.")).toBeVisible();
  await expect.poll(() => page.evaluate(() => navigator.clipboard.readText())).toBe(code);

  const context = await browser.newContext({ baseURL, viewport: page.viewportSize(), timezoneId: "America/Sao_Paulo" });
  try {
    const student = await context.newPage();
    await login(student, "/Sincro/login", "aluno");
    await student.getByRole("button", { name: "Entrar em turma", exact: true }).first().click();
    await student.getByLabel("Código da turma").fill("0000000000000000");
    await student.getByRole("button", { name: "Confirmar ingresso" }).click();
    await expect(student.getByRole("alert")).toContainText("Código de turma inválido");
    await student.getByLabel("Código da turma").fill(code);
    await student.getByRole("button", { name: "Confirmar ingresso" }).click();
    await expect(student.getByRole("status")).toContainText(name);
    await student.goto("/Sincro/agenda");
    await student.getByRole("link", { name: new RegExp(`Projeto integrador.*${name}`) }).click();
    await expect(student.getByText("Atrasada", { exact: true })).toBeVisible();
    const input = student.getByLabel("Texto da entrega");
    await student.getByRole("button", { name: "Enviar entrega" }).click();
    await expect(input).toBeFocused();
    await input.fill("Resposta persistida pelo fluxo real.");
    await student.route("**/delivery", (route) => route.fulfill({ status: 503, json: { code: "UNAVAILABLE" } }), { times: 1 });
    await student.getByRole("button", { name: "Enviar entrega" }).click();
    await expect(student.getByRole("alert")).toContainText("Não foi possível enviar");
    await expect(input).toHaveValue("Resposta persistida pelo fluxo real.");
    await student.getByRole("button", { name: "Enviar entrega" }).click();
    await expect(student.getByText("Entregue com atraso", { exact: true })).toBeVisible();
    await student.reload();
    await expect(student.getByText("Resposta persistida pelo fluxo real.")).toBeVisible();
  } finally {
    await context.close();
  }
  await page.getByRole("button", { name: "Atualizar entregas" }).click();
  await expect(page.locator(".sc-delivery-roster .sc-status")).toHaveText("Entregue com atraso");
  const trigger = page.getByRole("button", { name: /Ver entrega de/ });
  await trigger.click();
  await expect(page.getByRole("dialog")).toContainText("Resposta persistida pelo fluxo real.");
  await page.keyboard.press("Escape");
  await expect(trigger).toBeFocused();
});

test("E07/E12: busca, prazos do mesmo dia e filtro vazio em São Paulo", async ({ page }) => {
  await page.goto("http://127.0.0.1:34784/");
  await page.evaluate(() => {
    sessionStorage.setItem("sincro-demo-user", "aluno@sincro.test");
    localStorage.setItem("sincro-demo-data", JSON.stringify({
      classes: [{ id: "teste", name: "Banco de Dados", members: ["aluno@sincro.test"] }],
      activities: [
        { id: "2", classId: "teste", title: "Segundo prazo", deadline: "2026-12-10T02:30:00Z", deliveries: {} },
        { id: "1", classId: "teste", title: "Primeiro prazo", deadline: "2026-12-09T23:30:00Z", deliveries: {} },
      ],
    }));
  });
  await page.clock.setFixedTime(new Date("2026-12-02T15:00:00Z"));
  await page.goto("http://127.0.0.1:34784/home");
  const search = page.getByRole("textbox", { name: "Buscar turma" });
  await search.fill("sem resultados");
  await expect(page.getByText("Nenhuma turma encontrada.")).toBeVisible();
  await search.clear();
  await expect(page.getByRole("link", { name: /Banco de Dados.*atividade/ })).toBeVisible();
  await page.goto("http://127.0.0.1:34784/agenda");
  const day = page.getByRole("heading", { name: /9 de dezembro/ });
  await expect(day).toBeVisible();
  const rows = day.locator("..").getByRole("link");
  await expect(rows).toHaveCount(2);
  await expect(rows.first()).toContainText("Primeiro prazo");
  await page.getByRole("button", { name: /^1 de dezembro/ }).click();
  await expect(page.getByText("Nenhum prazo neste dia.")).toBeVisible();
  await page.getByRole("button", { name: "Ver todos os prazos" }).click();
  await expect(rows).toHaveCount(2);
});

test("E18/E20/Q02: demonstração estática, tema persistente e auditoria automatizada", async ({ page }) => {
  const calls = [];
  page.on("request", (request) => {
    if (new URL(request.url()).pathname.startsWith("/api/")) calls.push(request.url());
  });
  await login(page, "http://127.0.0.1:34784/login", "aluno");
  await page.goto("http://127.0.0.1:34784/agenda");
  await expect(page.getByRole("heading", { name: "Minha agenda" })).toBeVisible();
  await page.getByRole("link", { name: /Diagrama de casos de uso/ }).first().click();
  await page.getByLabel("Texto da entrega").fill("Entrega da demonstração.");
  await page.getByRole("button", { name: "Enviar entrega" }).click();
  await page.reload();
  await expect(page.getByText("Entrega da demonstração.")).toBeVisible();
  await page.goto("http://127.0.0.1:34784/configuracoes");
  for (const dark of [false, true]) {
    if (dark) await page.getByRole("switch", { name: "Modo escuro" }).click();
    await expect(page.getByRole("switch", { name: "Modo escuro" })).toHaveAttribute("aria-checked", String(dark));
    const result = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21aa"]).analyze();
    expect(result.violations.map(({ id, nodes }) => ({ id, targets: nodes.map((node) => node.target) }))).toEqual([]);
  }
  await page.reload();
  await expect(page.getByRole("switch", { name: "Modo escuro" })).toBeChecked();
  expect(calls).toEqual([]);
});

test("E21: demonstração estática cobre turma, publicação, ingresso e entrega", async ({ page }) => {
  const demo = "http://127.0.0.1:34784";
  const logout = async () => {
    await page.getByRole("button", { name: "Sair", exact: true }).last().click();
    await expect(page).toHaveURL(/login$/);
  };
  await login(page, demo + "/login", "professor");
  await page.getByRole("button", { name: "Criar turma", exact: true }).first().click();
  await page.getByLabel("Nome da turma").fill("Turma da demonstração");
  await page.getByRole("dialog").getByRole("button", { name: "Criar turma", exact: true }).click();
  await expect(page.getByRole("heading", { name: "Turma criada" })).toBeVisible();
  await page.keyboard.press("Escape");
  const code = await page.locator(".sc-class-code strong").innerText();
  await page.getByRole("link", { name: "Nova atividade" }).click();
  await page.getByLabel("Título", { exact: true }).fill("Resumo da aula");
  await page.getByLabel("Instruções", { exact: true }).fill("Escreva um resumo.");
  await page.getByLabel("Data de entrega", { exact: true }).fill("2099-01-01");
  await page.getByLabel("Horário de entrega", { exact: true }).fill("10:00");
  await page.getByRole("button", { name: "Publicar atividade" }).click();
  await expect(page.getByRole("link", { name: /Resumo da aula/ })).toBeVisible();
  await logout();

  await login(page, demo + "/login", "aluno");
  await page.getByRole("button", { name: "Entrar em turma", exact: true }).first().click();
  await page.getByLabel("Código da turma").fill(code.toLowerCase());
  await page.getByRole("button", { name: "Confirmar ingresso" }).click();
  await expect(page.getByRole("status")).toContainText("Turma da demonstração");
  await page.getByRole("link", { name: /Resumo da aula/ }).first().click();
  await expect(page.getByRole("heading", { name: "Resumo da aula" })).toBeVisible();
  await expect(page.locator(".sc-activity-header .sc-status")).toHaveText("Pendente");
  await page.getByLabel("Texto da entrega").fill("Resumo enviado na demonstração.");
  await page.getByRole("button", { name: "Enviar entrega" }).click();
  await expect(page.locator(".sc-activity-header .sc-status")).toHaveText("Entregue");
  const activity = page.url();
  await logout();

  await login(page, demo + "/login", "professor");
  await page.goto(activity);
  await page.getByRole("button", { name: "Ver entrega de Marina Oliveira" }).click();
  await expect(page.getByRole("dialog")).toContainText("Resumo enviado na demonstração.");
});

test("E22: o painel do aluno traz atividades novas ao voltar para a aba", async ({ page, browser, baseURL }) => {
  const origin = new URL(baseURL).origin;
  const teacher = await browser.newContext({ baseURL });
  try {
    const teacherPage = await teacher.newPage();
    await login(teacherPage, "/Sincro/login", "professor");
    const api = (path, data) => teacherPage.request.post("/api/classes" + path, { data, headers: { Origin: origin } });
    const group = (await (await api("", { name: `Foco ${randomUUID().slice(0, 8)}` })).json()).class;

    await page.clock.install();
    await login(page, "/Sincro/login", "aluno");
    await page.getByRole("button", { name: "Entrar em turma", exact: true }).first().click();
    await page.getByLabel("Código da turma").fill(group.code);
    await page.getByRole("button", { name: "Confirmar ingresso" }).click();
    await expect(page.getByRole("link", { name: new RegExp(`${group.name}.*0 atividade`) })).toBeVisible();

    const published = await api(`/${group.id}/activities`, {
      id: randomUUID(), title: `Leitura ${group.name}`, instructions: "Leia o capítulo.", date: "2099-01-01", time: "10:00",
    });
    expect(published.status()).toBe(201);
    await page.clock.fastForward("00:31");
    await page.evaluate(() => window.dispatchEvent(new Event("focus")));
    await expect(page.getByRole("link", { name: new RegExp(`${group.name}.*1 atividade`) })).toBeVisible();
    await page.getByRole("link", { name: new RegExp(`${group.name}.*1 atividade`) }).click();
    await expect(page.getByRole("link", { name: new RegExp(`Leitura ${group.name}`) })).toBeVisible();
  } finally {
    await teacher.close();
  }
});

// Percorre a gestão do professor: renomear, remover aluno, editar e excluir atividade e excluir a turma.
async function manageFlow(page, base) {
  const name = `Gestão ${randomUUID().slice(0, 8)}`;
  const logout = async () => {
    await page.getByRole("button", { name: "Sair", exact: true }).last().click();
    await expect(page).toHaveURL(/login$/);
  };
  await login(page, base + "/login", "professor");
  await page.getByRole("button", { name: "Criar turma", exact: true }).first().click();
  await page.getByLabel("Nome da turma").fill(name);
  await page.getByRole("dialog").getByRole("button", { name: "Criar turma", exact: true }).click();
  await expect(page.getByRole("heading", { name: "Turma criada" })).toBeVisible();
  await page.keyboard.press("Escape");
  const classUrl = page.url();
  const code = await page.locator(".sc-class-code strong").innerText();

  await page.getByRole("button", { name: "Renomear turma" }).click();
  const rename = page.getByRole("dialog", { name: "Renomear turma" });
  await expect(rename.getByLabel("Nome da turma")).toHaveValue(name);
  await rename.getByLabel("Nome da turma").fill(" ");
  await rename.getByRole("button", { name: "Salvar nome" }).click();
  await expect(rename.getByRole("alert")).toHaveText("Informe o nome da turma.");
  await rename.getByLabel("Nome da turma").fill(name + " B");
  await rename.getByRole("button", { name: "Salvar nome" }).click();
  await expect(page.getByRole("heading", { name: name + " B", exact: true })).toBeVisible();
  await logout();

  await login(page, base + "/login", "aluno");
  await page.getByRole("button", { name: "Entrar em turma", exact: true }).first().click();
  await page.getByLabel("Código da turma").fill(code);
  await page.getByRole("button", { name: "Confirmar ingresso" }).click();
  await expect(page.getByRole("status")).toContainText(name + " B");
  await logout();

  await login(page, base + "/login", "professor");
  await page.goto(classUrl);
  await expect(page.getByRole("heading", { name: "Alunos (1)" })).toBeVisible();
  await page.getByRole("button", { name: "Remover Marina Oliveira" }).click();
  await page.getByRole("dialog", { name: "Remover aluno" }).getByRole("button", { name: "Remover", exact: true }).click();
  await expect(page.getByText("Nenhum aluno nesta turma.")).toBeVisible();
  await expect(page.getByRole("status")).toContainText("Marina Oliveira foi removido");

  await page.getByRole("link", { name: "Nova atividade" }).click();
  await page.getByLabel("Título", { exact: true }).fill("Atividade original");
  await page.getByLabel("Instruções", { exact: true }).fill("Primeira versão.");
  await page.getByLabel("Data de entrega", { exact: true }).fill("2099-01-01");
  await page.getByLabel("Horário de entrega", { exact: true }).fill("10:00");
  await page.getByRole("button", { name: "Publicar atividade" }).click();
  await page.getByRole("link", { name: /Atividade original/ }).click();
  await page.getByRole("link", { name: "Editar atividade" }).click();
  await expect(page.getByLabel("Título", { exact: true })).toHaveValue("Atividade original");
  await expect(page.getByLabel("Horário de entrega", { exact: true })).toHaveValue("10:00");
  await expect(page.getByRole("combobox", { name: "Turma" })).toBeDisabled();
  await page.getByLabel("Título", { exact: true }).fill("Atividade editada");
  await page.getByLabel("Horário de entrega", { exact: true }).fill("11:30");
  await page.getByRole("button", { name: "Salvar alterações" }).click();
  await expect(page.getByRole("heading", { name: "Atividade editada" })).toBeVisible();
  await expect(page.getByText("Prazo: 01/01/2099, 11:30")).toBeVisible();
  await expect(page.getByText("Atividade atualizada.")).toBeVisible();

  await page.getByRole("button", { name: "Excluir atividade" }).click();
  const confirmActivity = page.getByRole("dialog", { name: "Excluir atividade" });
  await confirmActivity.getByRole("button", { name: "Cancelar" }).click();
  await expect(confirmActivity).toBeHidden();
  await page.getByRole("button", { name: "Excluir atividade" }).click();
  await confirmActivity.getByRole("button", { name: "Excluir", exact: true }).click();
  await expect(page.getByText("Esta turma ainda não tem atividades.")).toBeVisible();

  await page.getByRole("button", { name: "Excluir turma" }).click();
  await page.getByRole("dialog", { name: "Excluir turma" }).getByRole("button", { name: "Excluir", exact: true }).click();
  await expect(page).toHaveURL(/painel-professor$/);
  await expect(page.getByRole("status")).toContainText(`Turma ${name} B excluída.`);
  await expect(page.getByRole("link", { name: new RegExp(name) })).toHaveCount(0);
}

test("E23: professor gerencia turma, alunos e atividades pela API", async ({ page }) => {
  await manageFlow(page, "/Sincro");
});

test("E24: a demonstração estática oferece a mesma gestão", async ({ page }) => {
  await manageFlow(page, "http://127.0.0.1:34784");
});

test("E25: troca de senha valida os campos e protege as contas de demonstração", async ({ page }) => {
  await login(page, "/Sincro/login", "aluno");
  await page.goto("/Sincro/configuracoes");
  const form = page.getByRole("region", { name: "Trocar senha" });
  await form.getByLabel("Senha atual").fill("sincro-demo");
  await form.getByLabel("Nova senha", { exact: true }).fill("nova-senha-1");
  await form.getByLabel("Confirme a nova senha").fill("outra-senha");
  await form.getByRole("button", { name: "Trocar senha" }).click();
  await expect(form.getByRole("alert")).toHaveText("A confirmação não confere com a nova senha.");
  await expect(form.getByLabel("Confirme a nova senha")).toBeFocused();
  await form.getByLabel("Confirme a nova senha").fill("nova-senha-1");
  await form.getByRole("button", { name: "Trocar senha" }).click();
  await expect(form.getByRole("alert")).toHaveText("As contas de demonstração não podem trocar a senha.");
  const result = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21aa"]).analyze();
  expect(result.violations.map(({ id, nodes }) => ({ id, targets: nodes.map((node) => node.target) }))).toEqual([]);
});
