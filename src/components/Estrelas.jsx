// Mostra 5 estrelas. As estrelas até a nota ficam douradas.
// Se receber aoEscolher, dá para clicar e escolher a nota.
export const Estrelas = ({ nota, aoEscolher }) => {
  return (
    <div className="star-rating">
      {[1, 2, 3, 4, 5].map((n) => (
        <button
          key={n}
          type="button"
          className={aoEscolher ? 'star-btn' : 'star-btn star-btn--readonly'}
          onClick={() => aoEscolher && aoEscolher(n)}
          style={{ color: n <= nota ? '#f59e0b' : 'rgba(255,255,255,0.15)' }}
        >
          ★
        </button>
      ))}
    </div>
  );
};