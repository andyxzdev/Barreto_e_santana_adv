import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import "./App.scss";

import IconeDirCivil from "../../assets/icons/civil.svg";
import IconeFamily from "../../assets/icons/family.svg";
import IconeShield from "../../assets/icons/shield.svg";
import IconeCart from "../../assets/icons/cart.svg";
import IconeTransito from "../../assets/icons/transit.svg";
import LogoPequena from "../../assets/logo/logonova2.png";
import IconWorld from "../../assets/icons/world.svg";
import IconBusiness2 from "../../assets/icons/business2.svg";
import IconBusiness from "../../assets/icons/business.svg";
import IconLocalizationYellow from "../../assets/icons/localization2.svg";
import IconPerson from "../../assets/icons/person.svg";
import Arrow from "../../assets/icons/arrow.svg";

import ImgAtendimento from "../../assets/arts/anna-clara-atendimento.png";
import ImgAreas from "../../assets/arts/nova1.jpg";
import BannerBaixo from "../../assets/banners/anna-clara-banner-sem-dourado.png";

import Header from "../../assets/components/header/Header.jsx";
import "../../assets/components/header/Header.scss";
import Results from "../../assets/components/results/Results.jsx";
import "../../assets/components/results/Results.scss";
import FeedbackCarousel from "../../assets/components/carroussel/FeedbackCarousel.jsx";
import "../../assets/components/carroussel/FeedbackCarousel.scss";
import Forms from "../../assets/components/forms/Forms.jsx";
import "../../assets/components/forms/Forms.scss";
import Footer from "../../assets/components/footer/Footer.jsx";
import "../../assets/components/footer/Footer.scss";
import ButtonContact from "../../assets/components/button/ButtonContact.jsx";
import "../../assets/components/button/ButtonContact.scss";

function App() {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
      offset: 120,
      easing: "ease-in-cubic",
    });
  }, []);

  return (
    <>
      <main>
        <div className="home-contact-bar">
          <p>Atendimento em Belo Horizonte e em todo o Brasil</p>
          <a href="mailto:annaclarabarretoadv@gmail.com">annaclarabarretoadv@gmail.com</a>
        </div>
        <Header />
        <section className="Topo-inicio">
          <div className="infos-topo" id="topo">
            <h1>Advocacia Trabalhista com Estratégia e Clareza</h1>
            <h3>
              Defesa técnica e atendimento personalizado para proteger seus direitos trabalhistas com estratégia, segurança e responsabilidade.
            </h3>
            <h3>
              Com sede em Belo Horizonte e atendimento em todo o Brasil, cada caso recebe análise individual e orientação clara, da avaliação inicial às medidas jurídicas cabíveis.
            </h3>
            {/* <button
              className="Button_hero"
              onClick={() => {
                toggleMenu();
                window.open("https://wa.me/5531991838165", "_blank");
              }}
            >
              Fale conosco
            </button> */}

            <ButtonContact Text="Fale conosco" />
          </div>
        </section>

        <section className="Muito_alem" id="valores">
          <div className="infoss">
            <img
              src={LogoPequena}
              alt="Anna Clara, Advogada Trabalhista"
              className="Logo_pequena"
              data-aos="fade-up"
            />
            <h1 data-aos="fade-down">
              Muito além do Direito. Um compromisso com pessoas.
            </h1>
            <h3 data-aos="fade-up">
              Nossa atuação é guiada por ética, transparência e
              responsabilidade. Acreditamos em um atendimento próximo,
              estratégico e personalizado, onde cada caso é tratado com atenção
              real e respeito à história de cada cliente.
            </h3>
            <img src={Arrow} alt="" className="Arrow" data-aos="fade-up" />
          </div>
        </section>

        <section className="Atendimento" id="atendimento">
          <div className="Titulo" data-aos="fade-up">
            {/* <h1>
              Atendimento em Belo Horizonte<br></br>e em todo o Brasil
            </h1> */}
          </div>

          <div className="infos">
            <div className="texto_e_imagem">
              <div className="texto" data-aos="fade-right">
                <h1>
                  Atendimento Jurídico Especializado em Belo Horizonte e em Todo
                  o Brasil
                </h1>

                <h2>
                  Advocacia estratégica para pessoas e empresas, com atendimento
                  presencial em Belo Horizonte e atuação em todo o Brasil.
                </h2>
                <div className="icon_e_infos">
                  <img src={IconLocalizationYellow} alt="" />
                  <li>
                    <h3>Belo Horizonte – MG</h3>
                    <p>
                      Atendimento presencial com estrutura completa e suporte
                      jurídico personalizado
                    </p>
                  </li>
                </div>
                <div className="icon_e_infos">
                  <img src={IconWorld} alt="" />
                  <li>
                    <h3>Atendimento Online Nacional</h3>
                    <p>
                      Consultoria e acompanhamento processual para clientes em
                      qualquer estado do Brasil.
                    </p>
                  </li>
                </div>
                <div className="icon_e_infos">
                  <img src={IconBusiness2} alt="" />
                  <li>
                    <h3>Especialização em Direito do Trabalho</h3>
                    <p>
                      Atuação focada na defesa técnica e estratégica dos seus
                      direitos trabalhistas
                    </p>
                  </li>
                </div>
                <div className="icon_e_infos">
                  <img src={IconPerson} alt="" />
                  <li>
                    <h3>Canal Direto com o Advogado</h3>
                    <p>
                      Comunicação clara, acompanhamento contínuo e suporte
                      rápido.
                    </p>
                  </li>
                </div>
              </div>
              <img
                src={ImgAtendimento}
                alt=""
                className="Img_dra1"
                data-aos="fade-left"
              />
            </div>
          </div>
        </section>
        <section id="resultados">
          <Results />
        </section>

        <section className="Areass" id="areas">
          <div className="infos">
            <img src={ImgAreas} alt="" className="Img-art" />
            <div className="textoss">
              <div className="titulo" data-aos="fade-up">
                <h1>Áreas de atuação</h1>
              </div>
              <p>Conheça algumas das situações em que posso te ajudar.</p>

              <div className="textos-areas">
                <div className="coluna" data-aos="fade-left">
                  <div className="area1">
                    <img src={IconeDirCivil} alt="" />
                    <span className="area-number">01</span>
                    <h1>Direito Trabalhista</h1>
                    <li>
                      <p>
                        Estabilidade da gestante
                      </p>
                    </li>
                    <li><p>Rescisão indireta</p></li>
                    <li><p>Reversão de justa causa</p></li>
                    <li><p>Verbas rescisórias</p></li>
                    <li><p>Trabalho sem carteira assinada</p></li>
                    <li><p>Horas extras e adicionais</p></li>
                    <li><p>Assédio moral e sexual</p></li>
                    <li><p>Acidentes de trabalho</p></li>
                  </div>
                  <div className="area1">
                    <img src={IconeFamily} alt="" />
                    <span className="area-number">02</span>
                    <h1>Direito Civil</h1>
                    <li>
                      <p>
                        Indenizações por danos morais e materiais
                      </p>
                    </li>
                    <li><p>Elaboração e revisão de contratos</p></li>
                    <li><p>Cobranças de dívidas</p></li>
                    <li><p>Descumprimento de contratos</p></li>
                    <li><p>Conflitos entre vizinhos</p></li>
                    <li><p>Problemas com imóveis e aluguéis</p></li>
                    <li><p>Responsabilidade civil</p></li>
                  </div>
                  <div className="area1">
                    <img src={IconBusiness2} alt="" />
                    <span className="area-number">03</span>
                    <h1>Direito de Família e Sucessões</h1>
                    <li>
                      <p>
                        Divórcio consensual e litigioso
                      </p>
                    </li>
                    <li><p>Pensão alimentícia</p></li>
                    <li><p>Guarda e regulamentação de visitas</p></li>
                    <li><p>Reconhecimento e dissolução de união estável</p></li>
                    <li><p>Partilha de bens</p></li>
                    <li><p>Investigação de paternidade</p></li>
                    <li><p>Inventários e heranças</p></li>
                  </div>
                </div>
                <div className="coluna" data-aos="fade-right">
                  <div className="area1">
                    <img src={IconeShield} alt="" />
                    <span className="area-number">04</span>
                    <h1>Direito Previdenciário</h1>
                    <li>
                      <p>
                        Aposentadorias
                      </p>
                    </li>
                    <li><p>Auxílio por incapacidade temporária</p></li>
                    <li><p>Salário-maternidade</p></li>
                    <li><p>Pensão por morte</p></li>
                    <li><p>BPC/LOAS</p></li>
                    <li><p>Benefícios negados pelo INSS</p></li>
                    <li><p>Revisão de benefícios</p></li>
                  </div>
                  <div className="area1">
                    <img src={IconeCart} alt="" />
                    <span className="area-number">05</span>
                    <h1>Direito do Consumidor</h1>
                    <li>
                      <p>
                        Negativação indevida
                      </p>
                    </li>
                    <li><p>Cobranças abusivas</p></li>
                    <li><p>Fraudes e golpes bancários</p></li>
                    <li><p>Empréstimos não autorizados</p></li>
                    <li><p>Produtos com defeito</p></li>
                    <li><p>Problemas com planos de saúde</p></li>
                    <li><p>Atrasos e cancelamentos de voos</p></li>
                  </div>
                  <div className="area1">
                    <img src={IconeTransito} alt="" />
                    <span className="area-number">06</span>
                    <h1>Direito de Trânsito</h1>
                    <li>
                      <p>
                        Recursos de multas
                      </p>
                    </li>
                    <li><p>Suspensão da CNH</p></li>
                    <li><p>Cassação da CNH</p></li>
                    <li><p>Defesa em processos administrativos</p></li>
                    <li><p>Infrações da Lei Seca</p></li>
                    <li><p>Acidentes de trânsito</p></li>
                    <li><p>Indenizações por danos materiais e morais</p></li>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="feedbacks">
          <FeedbackCarousel />
        </section>

        <section className="Banner-baixo">
          <img
            src={BannerBaixo}
            alt=""
            className="banner-img"
          />
        </section>

        <section className="Formulario" id="contato">
          <div className="infoss">
            <div className="textos">
              <h1 data-aos="fade-left">Como podemos te ajudar?</h1>
              <li data-aos="fade-right">
                <h2 className="">
                  Estamos prontas para te orientar e defender seus direitos.
                </h2>
              </li>
              <li data-aos="fade-up">
                <h3>
                  Cada situação jurídica demanda atenção individualizada e
                  estratégia bem definida. Por isso, atuamos com análise técnica
                  detalhada, planejamento jurídico estruturado e acompanhamento
                  constante para assegurar a melhor condução do seu caso.
                </h3>
              </li>
              <li data-aos="fade-down">
                <h3>
                  Nosso compromisso é oferecer orientação clara, defesa
                  consistente e suporte próximo durante todas as fases do
                  processo, sempre com transparência e responsabilidade.
                </h3>
              </li>
              <li data-aos="fade-down">
                <h3>
                  Preencha o formulário ao lado e nossa equipe retornará o
                  contato com agilidade para avaliar sua demanda e indicar a
                  melhor estratégia jurídica.
                </h3>
              </li>
            </div>

            <Forms />
          </div>
        </section>
        <Footer />
      </main>
    </>
  );
}

export default App;
