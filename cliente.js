// O HTML fornece o link verificado mesmo se a consulta ao GitHub estiver indisponível.
async function sincronizarDownload() {
  const resposta = await fetch('https://raw.githubusercontent.com/legasrossini/frontmine-client/main/README.md');
  if (!resposta.ok) return;
  const texto = await resposta.text();
  const link = texto.match(/\[cliente\]\((https:\/\/github\.com\/legasrossini\/frontmine-client\/releases\/download\/v[\w.-]+\/FrontMine-Client\.zip)\)/i);
  if (link) document.getElementById('client-download').href = link[1];
}
sincronizarDownload().catch(() => {});
