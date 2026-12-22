import { useEffect, useRef, useState } from "react";
import "./FeedbackCarousel.scss";

import Img1 from "../../feedbacks/img1.png";
import Img2 from "../../feedbacks/img2.png";
import Img4 from "../../feedbacks/img4.jpeg";

const feedbacks = [
  {
    name: "Letícia Quintano",
    role: "Ação contra concessionária",
    text: "Recebi cobranças superiores a dez vezes a média mensal e corria risco de corte no fornecimento de água, mesmo com uma recém-nascida em casa. A equipe atuou com rapidez e conseguimos decisão favorável suspendendo a cobrança e garantindo meus direitos.",
    avatar: Img4,
  },
  {
    name: "Elaine Ambrósio",
    role: "Defesa em Execução",
    text: "Tive um problema com minha operadora de telefone e, prontamente, vocês se disponibilizaram para me ajudar. Fui muito bem atendida, com atenção e profissionalismo durante todo o processo. Agradeço pelo suporte e pela dedicação em buscar a melhor solução para o meu caso.",
    avatar: Img2,
  },
  {
    name: "Wallace Reis",
    role: "Feedback",
    text: "Me acompanham desde o início da minha primeira empresa. são muito competentes!. Recomendo.",
    avatar: Img1,
  },
  {
    name: "Wellington Soares Menezes",
    role: "2 avaliações · 0 foto",
    text: "Ótima advogada super indico",
    date: "Há 7 semanas",
    avatar: null,
  },
  {
    name: "Luciana de Paula",
    role: "1 avaliação · 0 foto",
    text: "Advogada maravilhosa. Super indico de olhos fechados. Atenciosa com os clientes.",
    date: "Há 9 semanas",
    avatar: null,
  },
  {
    name: "Letícia Caroline",
    role: "2 avaliações · 0 foto",
    text: "Maravilhosa, excelente profissional",
    date: "Há 9 semanas",
    avatar: null,
  },
  {
    name: "Adriana Alves",
    role: "",
    text: "Gostaria de registrar meu agradecimento e reconhecimento pelo trabalho da Dra. [Ana Clara Barreto]. Ela conduziu meu caso com ética e determinação, alcançando o melhor resultado possível. Sempre muito atenciosa e pronta para esclarecer minhas dúvidas. Uma advogada brilhante e dedicada. Excelente profissional!",
    date: "2 meses atrás",
    avatar: null,
  },
];

export default function FeedbackCarousel() {
  const [index, setIndex] = useState(0);
  const trackRef = useRef(null);

  const total = feedbacks.length;

  const getVisibleCount = () => {
    const track = trackRef.current;
    const card = track?.querySelector(".card");
    if (!card) return 1;
    const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
    const viewportWidth = track.parentElement.getBoundingClientRect().width;
    const cardWidth = card.getBoundingClientRect().width;
    return Math.max(1, Math.floor((viewportWidth + gap) / (cardWidth + gap) + 0.01));
  };

  const next = () => {
    const step = getVisibleCount();
    setIndex((prev) => prev + step);
  };

  const prev = () => {
    const step = getVisibleCount();
    setIndex((prev) => prev - step);
  };

  useEffect(() => {
    const track = trackRef.current;
    const card = track?.querySelector(".card");
    if (!card) return;

    const positionTrack = (slide, animate = true) => {
      const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
      const step = card.getBoundingClientRect().width + gap;
      track.style.transition = animate ? "transform 0.6s ease" : "none";
      track.style.transform = `translateX(${-Math.max(0, slide) * step}px)`;
    };

    positionTrack(index);
    let observedWidth = track.parentElement.getBoundingClientRect().width;
    const observer = new ResizeObserver(([entry]) => {
      if (Math.abs(entry.contentRect.width - observedWidth) < 0.5) return;
      observedWidth = entry.contentRect.width;
      positionTrack(index, false);
    });
    observer.observe(track.parentElement);

    let resetTimer;
    if (index >= total || index < 0) {
      resetTimer = setTimeout(() => {
        const wrappedIndex = ((index % total) + total) % total;
        positionTrack(wrappedIndex, false);
        setIndex(wrappedIndex);
      }, 600);
    }

    return () => {
      observer.disconnect();
      clearTimeout(resetTimer);
    };
  }, [index, total]);

  return (
    <section className="feedback-section">
      <h1>O que nossos clientes dizem</h1>
      <div className="google-reviews-brand" aria-label="Avaliações no Google">
        <span className="google-g">G</span>
        <span>Google</span>
      </div>

      <div className="carousel">
        <button className="nav prev" onClick={prev}>
          ‹
        </button>

        <div className="viewport">
          <div className="track" ref={trackRef}>
            {[...feedbacks, ...feedbacks, feedbacks[0]].map((item, i) => (
              <div className="card" key={i}>
                <div className="header">
                  {/* <div className="avatar-number">
                    {String(i + 1).padStart(2, "0")}
                  </div> */}
                  {item.avatar && <img src={item.avatar} alt={item.name} />}
                  <div>
                    <strong>{item.name}</strong>
                    {item.role && <span>{item.role}</span>}
                  </div>
                  <span className="google-g" aria-hidden="true">G</span>
                </div>

                <p>“{item.text}”</p>

                <div className="rating-row">
                  <span className="stars">★★★★★</span>
                  {item.date && <span className="review-date">{item.date}</span>}
                </div>
              </div>
            ))}
          </div>
        </div>

        <button className="nav next" onClick={next}>
          ›
        </button>
      </div>
    </section>
  );
}
