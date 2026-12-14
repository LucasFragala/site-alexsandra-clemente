let ul = document.querySelector('nav .ul');

function openMenu() {
    if (ul) ul.classList.add('open');
}

function closeMenu() {
    if (ul) ul.classList.remove('open');
}

function enviarMensagemWhatsApp(event) {
    if (event) event.preventDefault();
    var numeroTelefone = "5516988154180";
    var mensagem = "Olá! Gostaria de saber mais informações sobre o agendamento de sessões de psicoterapia.";
    var url = "https://wa.me/" + numeroTelefone + "?text=" + encodeURIComponent(mensagem);
    window.open(url, "_blank", "noopener,noreferrer");
}

function enviarFormWhatsApp(event) {
    if (event) event.preventDefault();
    var nome = document.getElementById("nome").value.trim();
    var contato = document.getElementById("contato").value.trim();
    var assunto = document.getElementById("assunto").value.trim();
    var mensagem = document.getElementById("mensagem").value.trim();

    if (!nome || !contato || !assunto || !mensagem) {
        alert("Por favor, preencha todos os campos antes de solicitar o agendamento.");
        return;
    }

    var numeroTelefone = "5516988154180";
    var mensagemWhatsApp =
        "Olá, Alexsandra! Gostaria de solicitar um agendamento pelo site:\n\n" +
        "Nome: " + nome + "\n" +
        "E-mail / WhatsApp: " + contato + "\n" +
        "Assunto: " + assunto + "\n" +
        "Mensagem: " + mensagem;

    var url = "https://wa.me/" + numeroTelefone + "?text=" + encodeURIComponent(mensagemWhatsApp);
    window.open(url, "_blank", "noopener,noreferrer");
}
