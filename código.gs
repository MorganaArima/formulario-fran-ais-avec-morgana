 function doGet() {
return HtmlService
.createHtmlOutputFromFile("index")
.setTitle("Français avec Morgana");
}
function doPost(e) {
const dados = {
nome: e.parameter.nome,
idade: e.parameter.idade,
email: e.parameter.email,
nivel: e.parameter.nivel,
objetivo: e.parameter.objetivo
};

const resposta = salvarResposta(dados);

return ContentService
.createTextOutput(resposta)
.setMimeType(ContentService.MimeType.TEXT);
}

// COLOQUE SEU E-MAIL AQUI
const EMAIL_NOTIFICACAO = "moreburim@gmail.com";


function salvarResposta(dados) {

const arquivo = SpreadsheetApp.openById(
"1Jn7maggOi1Ky7cTyNZqmTM0F8w3qrkrvIyJa6GZIGAE"
);

const planilha = arquivo.getSheetByName("Página1");

if (!planilha) {
throw new Error("A aba Página1 não foi encontrada!");
}

// Salvar respostas na planilha
planilha.appendRow([
new Date(),
dados.nome,
dados.idade,
dados.email,
dados.nivel,
dados.objetivo
]);

// Preparar notificação
const assunto = "Nova inscrição - Français avec Morgana";

const mensagem =
"Você recebeu uma nova inscrição!\n\n" +
"Nome: " + dados.nome + "\n" +
"Idade: " + dados.idade + "\n" +
"E-mail: " + dados.email + "\n" +
"Nível: " + dados.nivel + "\n" +
"Objetivo: " + dados.objetivo + "\n\n" +
"Acesse sua planilha para consultar as respostas.";

// Enviar notificação
try {

MailApp.sendEmail({
to: EMAIL_NOTIFICACAO,
subject: assunto,
body: mensagem
});

return "Respostas salvas e notificação enviada!";

} catch (erro) {

console.error("Erro ao enviar notificação: " + erro);

return "Respostas salvas, mas houve um erro ao enviar a notificação.";

}
}

