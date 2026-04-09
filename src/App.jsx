import { useState, useEffect } from "react";

export default function App() {
  const [showMessage, setShowMessage] = useState(false);
  const [timeLeft, setTimeLeft] = useState(5);
  const [photoIndex, setPhotoIndex] = useState(0);
  const [showFinalPhoto, setShowFinalPhoto] = useState(false);

  const fullMessage = `Happy Birthday Future Doctor 💖

Happy Birthday to the most hardworking and caring person I know 🩺✨

Even though we are miles apart, I feel so proud watching you chase your dream ❤️

I miss you more than words can express… but my heart is always with you 💕`;

  const [typedText, setTypedText] = useState("");
  const [index, setIndex] = useState(0);

  const styles = `
  @keyframes floatUp {
    0% { transform: translateY(0); opacity: 0; }
    50% { opacity: 1; }
    100% { transform: translateY(-100vh); opacity: 0; }
  }`;

  const photos = [
    "/photo1.jpg","/photo2.jpg","/photo3.jpg","/photo4.jpg","/photo5.jpg",
    "/photo6.jpg","/photo7.jpg","/photo8.jpg","/photo9.jpg","/photo10.jpg",
    "/photo11.jpg","/photo12.jpg","/photo13.jpg","/photo14.jpg","/photo15.jpg",
    "/photo16.jpg","/photo17.jpg","/photo18.jpg","/photo19.jpg","/photo20.jpg",
    "/photo21.jpg","/photo22.jpg","/photo23.jpg","/photo24.jpg","/photo25.jpg",
    "/photo26.jpg"
  ];

  // Countdown
  useEffect(() => {
    if (timeLeft > 0) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(timer);
    } else {
      setShowMessage(true);
    }
  }, [timeLeft]);

  // Slideshow
  useEffect(() => {
    if (showMessage) {
      const slide = setInterval(() => {
        setPhotoIndex((prev) => (prev + 1) % photos.length);
      }, 1500);
      return () => clearInterval(slide);
    }
  }, [showMessage]);

  // Typing Effect
  useEffect(() => {
    if (showMessage && index < fullMessage.length) {
      const timer = setTimeout(() => {
        setTypedText((prev) => prev + fullMessage[index]);
        setIndex(index + 1);
      }, 40);
      return () => clearTimeout(timer);
    }
  }, [index, showMessage]);

  return (
    <div style={{
      minHeight: "100vh",
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
      alignItems: "center",
      backgroundImage: "url('/bg.jpg')",
      backgroundSize: "cover",
      backgroundPosition: "center",
      backgroundRepeat: "no-repeat",
      backgroundColor: "rgba(0,0,0,0.5)",
      backgroundBlendMode: "darken",
      color: "white",
      textAlign: "center",
      padding: "20px"
    }}>

      <style>{styles}</style>

      {!showMessage ? (
        <div>
          <h1>🎁 Something Special is Coming</h1>
          <p>Get ready in {timeLeft}...</p>
        </div>
      ) : (
        <>
          <audio autoPlay loop>
            <source src="https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3" type="audio/mpeg" />
          </audio>

          <div style={{
            background: "rgba(255, 255, 255, 0.15)",
            backdropFilter: "blur(10px)",
            WebkitBackdropFilter: "blur(10px)",
            color: "white",
            padding: "25px",
            borderRadius: "20px",
            maxWidth: "400px",
            border: "1px solid rgba(255,255,255,0.3)",
            boxShadow: "0 8px 32px rgba(0,0,0,0.3)"
          }}>
            
            <h1>🎉 Happy Birthday 💖</h1>

            <p style={{ whiteSpace: "pre-line", marginTop: "10px" }}>
              {typedText}
            </p>

            <img
              src={photos[photoIndex]}
              alt="memory"
              style={{ width: "100%", borderRadius: "15px", marginTop: "10px" }}
            />

            <button
              onClick={() => setShowFinalPhoto(true)}
              style={{
                marginTop: "15px",
                padding: "10px 15px",
                borderRadius: "100px",
                border: "none",
                cursor: "pointer"
              }}
            >
            click to Open Your Special Surprise 💖
            </button>
          </div>

          {/* Scrollable Popup */}
          {showFinalPhoto && (
            <div style={{
              position: "fixed",
              top: 0,
              left: 0,
              width: "100%",
              height: "100%",
              background: "rgba(0,0,0,0.7)",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              zIndex: 1000,
              padding: "20px"
            }}>
              <div style={{
                background: "white",
                borderRadius: "20px",
                maxWidth: "400px",
                width: "100%",
                maxHeight: "80vh",   // scrollable height
                overflowY: "auto",   // vertical scroll
                textAlign: "center",
                boxShadow: "0 8px 32px rgba(0,0,0,0.3)"
              }}>
                {/* Top Image */}
                <img
                  src="/photo27.jpg"
                  alt="final"
                  style={{
                    width: "100%",
                    height: "auto",
                    objectFit: "cover",
                    borderTopLeftRadius: "20px",
                    borderTopRightRadius: "20px"
                  }}
                />

                {/* Text */}
                <div style={{ padding: "15px" }}>
                  <h2 style={{ margin: "10px 0", color: "#333" }}>
                    💖 HAPPY BIRTHDAY MY GURL 💖
                  </h2>
                  <p style={{ color: "#555", lineHeight: "1.5" }}>
                    ENJOY THE DAY TO THE FULLEST 
                    We started off as strangers, just faces in the crowd
                    But through the years together, we laughed and we cried out loud
                    Through the ups and downs, we always had each other's back

                    We shared our dreams and secrets, all the highs and lows
                    Late night talks and inside jokes, only we would know
                    No matter where life takes us, we'll always be connected
                    Our friendship is unbreakable, it's something we've perfected
                    We'll remember the times we had, the memories we made
                    Forever friends, standing side by side, we'll never fade
                    Through the laughter and the tears, we'll always be there
                    Nothing can break the bond we share, forever friends we swear
                  </p>

                  {/* Close button */}
                  <button
                    onClick={() => setShowFinalPhoto(false)}
                    style={{
                      marginTop: "15px",
                      padding: "10px 20px",
                      borderRadius: "10px",
                      border: "none",
                      cursor: "pointer",
                      background: "#ff6b81",
                      color: "white",
                      fontWeight: "bold"
                    }}
                  >
                    Close ❌
                  </button>
                </div>
              </div>
            </div>
          )}

          

          {/* Floating Hearts */}
          <div style={{
            position: "fixed",
            bottom: 0,
            left: 0,
            width: "100%",
            pointerEvents: "none"
          }}>
            {[...Array(20)].map((_, i) => (
              <div key={i} style={{
                position: "absolute",
                left: Math.random() * 100 + "%",
                bottom: "-20px",
                fontSize: "20px",
                animation: `floatUp ${3 + Math.random() * 5}s linear infinite`,
                opacity: 0.7
              }}>
                ❤️
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}