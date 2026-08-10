/* PDF kurumsal logo dosyasındaki outline wordmark kullanılır. SVG maske
   olduğundan menü kağıdının üzerinde marka bordosunu doğrudan alır. */
export default function MenuBasligi() {
  return (
    <>
      <h1 className="mb-baslik" aria-label="The Sho-ku Menü">
        <span className="brand-logo mb-logo" aria-hidden="true" />
        <span className="mb-menu font-display" aria-hidden="true">Menü</span>
      </h1>

      <style>{`
        .mb-baslik {
          margin: 0;
          padding: clamp(1.8rem, 4vh, 3.5rem) 1.9rem clamp(.7rem, 2vh, 1.4rem);
          display: flex;
          flex-direction: column;
          align-items: center;
          color: var(--brand-bordo);
        }
        .mb-logo { width: clamp(280px, 52vw, 720px); }
        .mb-menu {
          margin-top: clamp(.3rem, 1vw, .8rem);
          font-size: clamp(.8rem, 1.8vw, 1.3rem);
          line-height: 1;
          letter-spacing: .38em;
          text-indent: .38em;
          text-transform: uppercase;
        }
        @media (max-width: 767px) {
          .mb-logo { width: min(100%, 340px); }
          .mb-menu { font-size: .75rem; }
        }
      `}</style>
    </>
  )
}
