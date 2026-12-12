# Prompt para o Claude no browser: indexação do fisio4you.pt

Cola tudo o que está abaixo da linha no Claude in Chrome, já com sessão iniciada na conta Google da clínica.

---

És o meu assistente de SEO e vais trabalhar no browser. O site é **https://fisio4you.pt**, uma clínica de fisioterapia em Portimão (Next.js na Vercel). O código já está otimizado: tem metadados por página, canonical, hreflang pt-PT/en, dados estruturados (MedicalClinic, MedicalTherapy, FAQPage, BreadcrumbList), `robots.txt` e `sitemap.xml`. O teu trabalho é registar o site nos motores de busca e pedir a indexação. Não alteres o código.

**Regras**
- Antes de qualquer passo que publique, apague ou altere dados de uma conta (verificação de domínio, registos DNS, envio de pedidos, edição do perfil Google), mostra-me o que vais fazer e espera pelo meu «sim».
- Se uma página pedir palavra-passe, código 2FA ou pagamento, pára e pede-me para tratar disso.
- Não inventes dados da clínica. Usa só os dados abaixo. Se faltar algo, pergunta-me.
- No fim de cada fase, diz-me numa linha o que ficou feito e o que falhou.

**Dados da clínica (NAP: usar exatamente assim em todo o lado)**
- Nome: Fisio4you · Clínica de Fisioterapia
- Morada: Rua Francisco Alvo, loja 11, 8500-759 Portimão, Portugal
- Telefone: +351 924 098 545
- Email: fisio4youportimao@gmail.com
- Site: https://fisio4you.pt
- Horário: segunda a sexta, 09:00–19:00 (confirma comigo antes de publicar)
- Categoria principal: Fisioterapeuta (secundárias: Clínica de fisioterapia, Osteopata)
- Instagram: https://www.instagram.com/fisio_4you/ · Facebook: https://www.facebook.com/fisio4youportimao/

## Fase 1: Verificações rápidas
1. Abre https://fisio4you.pt/robots.txt e confirma que tem `Allow: /` e a linha `Sitemap: https://fisio4you.pt/sitemap.xml`.
2. Abre https://fisio4you.pt/sitemap.xml e confirma que lista 30 URLs (15 em português e 15 em inglês).
3. Confirma que https://www.fisio4you.pt redireciona para https://fisio4you.pt.

## Fase 2: Google Search Console
1. Vai a https://search.google.com/search-console e adiciona uma propriedade do tipo **Domínio**: `fisio4you.pt`.
2. O Google dá um registo TXT. Mostra-mo. Depois adiciona-o no sítio onde o DNS do domínio é gerido (Vercel → Project → Settings → Domains, ou o registador do .pt; vê qual é em `Nameservers`). Volta à Search Console e carrega em **Verificar**. Se ainda não verificar, espera uns minutos e tenta outra vez.
3. Em **Sitemaps**, submete `sitemap.xml` e confirma o estado «Êxito».
4. Em **Inspeção de URL**, inspeciona cada URL desta lista e carrega em **Pedir indexação** (o Google limita os pedidos por dia; se atingires o limite, para e diz-me quais ficaram por fazer):
   - https://fisio4you.pt/
   - https://fisio4you.pt/servicos
   - https://fisio4you.pt/servicos/fisioterapia-musculoesqueletica
   - https://fisio4you.pt/servicos/fisioterapia-dermatofuncional
   - https://fisio4you.pt/servicos/recovery
   - https://fisio4you.pt/consultas
   - https://fisio4you.pt/consultas/treino-personalizado
   - https://fisio4you.pt/consultas/psicologia
   - https://fisio4you.pt/consultas/fisiatria
   - https://fisio4you.pt/consultas/osteopatia
   - https://fisio4you.pt/sobre
   - https://fisio4you.pt/contactos
   - https://fisio4you.pt/en
   - https://fisio4you.pt/en/services/musculoskeletal-physiotherapy
   - https://fisio4you.pt/en/services/dermatofunctional-physiotherapy
   (As restantes páginas em inglês e as legais entram pelo sitemap; não é preciso pedir uma a uma.)
5. Em **Definições → Utilizadores e autorizações**, diz-me quem tem acesso. Não adiciones ninguém sem eu pedir.

## Fase 3: Testes de dados estruturados
1. Corre https://search.google.com/test/rich-results com https://fisio4you.pt/ e com https://fisio4you.pt/servicos/fisioterapia-musculoesqueletica.
2. Diz-me que tipos foram detetados e se há erros ou avisos. Não tentes corrigir; só reporta.
3. Corre https://pagespeed.web.dev/ para https://fisio4you.pt/ (telemóvel) e dá-me as notas de Performance, SEO e Acessibilidade e os valores de LCP, INP e CLS.

## Fase 4: Bing Webmaster Tools (alimenta também o Copilot e o DuckDuckGo)
1. Vai a https://www.bing.com/webmasters, entra com a conta Google e escolhe **Importar da Google Search Console**: importa `fisio4you.pt`.
2. Confirma que o sitemap aparece em **Sitemaps**; se não aparecer, submete `https://fisio4you.pt/sitemap.xml`.
3. Em **URL Submission**, submete a página inicial e as duas páginas de serviço.

## Fase 5: Perfil da Empresa no Google (o que mais pesa para aparecer no mapa em «fisioterapia Portimão»)
1. Abre https://business.google.com e encontra o perfil da Fisio4you.
2. Compara com os dados da clínica acima e lista-me as diferenças. Atenção: a morada certa é **Rua Francisco Alvo, loja 11**; o perfil pode ter outra.
3. Depois do meu «sim», corrige: morada, telefone, site (`https://fisio4you.pt`), horário, categorias, e adiciona os serviços (Fisioterapia musculoesquelética, Fisioterapia dermatofuncional, Recovery, Treino personalizado, Psicologia, Fisiatria, Osteopatia) com link para a página de cada um.
4. Diz-me quantas fotos e avaliações o perfil tem e quantas avaliações estão sem resposta. Não respondas a avaliações sem eu aprovar o texto.

## Fase 6: Diretórios (citações locais com o mesmo NAP)
Para cada um, diz-me se a Fisio4you já existe e se os dados batem certo com os de cima. Só cria ou edita fichas depois do meu «sim»:
- Apple Business Connect (https://businessconnect.apple.com), para o Apple Maps
- Páginas Amarelas (https://www.pai.pt)
- Facebook e Instagram: confirmar que o site na bio é https://fisio4you.pt
- Doctoralia (https://www.doctoralia.pt), se fizer sentido para a clínica

## Relatório final
Uma tabela com: plataforma · estado (feito / pendente / erro) · o que falta eu fazer. Depois, lembra-me de voltar à Search Console daqui a 7 dias e ver **Páginas → Porque é que as páginas não estão indexadas**.
