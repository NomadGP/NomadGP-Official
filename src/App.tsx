export default function App() {
  const menu = [
    "👤 Profil",
    "🏎 Garage NGP",
    "🏆 Parties",
    "🎮 Jeux",
    "🎨 Arts Miniiiizcar",
    "👥 Team/Game Masters",
  ]

  return (
    <div style={{
      minHeight:"100vh",
      background:"#020617",
      color:"white",
      padding:"30px",
      fontFamily:"Arial"
    }}>

      <div
      style={{
      maxWidth:"1400px",
      margin:"auto",
      border:"2px solid #00d9ff",
      borderRadius:"35px",
      padding:"30px",
      boxShadow:"0 0 40px cyan"
      }}
      >

        <div
        style={{
        display:"flex",
        justifyContent:"space-between",
        marginBottom:"40px"
        }}
        >

          <div>
            <h1
            style={{
            color:"#ff7b00",
            fontSize:"50px"
            }}
            >
            NOMAD GP
            </h1>

            <div>2015</div>

          </div>

          <div>

          <h2
          style={{
          color:"#00d9ff"
          }}
          >
          BADGE JOUEUR
          </h2>

          </div>

          <div
          style={{
          textAlign:"right"
          }}
          >

          <h1
          style={{
          color:"#b84cff"
          }}
          >
          MINIIIIZCAR
          </h1>

          <div>
          ART • RACING • COMMUNITY
          </div>

          </div>

        </div>


        <div
        style={{
        display:"grid",
        gridTemplateColumns:"1fr 1fr 1fr",
        gap:"20px"
        }}
        >

          {/* GAUCHE */}

          <div
          style={{
          border:"1px solid orange",
          borderRadius:"25px",
          padding:"20px"
          }}
          >

            <img
            src="https://images.unsplash.com/photo-1560253023-3ec5d502959f?w=800"
            style={{
            width:"100%",
            borderRadius:"20px"
            }}
            />

            <h2
            style={{
            marginTop:"20px",
            color:"cyan"
            }}
            >
            NGP-2015-0427
            </h2>

          </div>


          {/* CENTRE */}

          <div>

            <div
            style={{
            border:"1px solid cyan",
            borderRadius:"25px",
            padding:"20px"
            }}
            >

            <div style={{color:"cyan"}}>

            PILOTE OFFICIEL NOMAD GP

            </div>

            <h1
            style={{
            fontSize:"60px"
            }}
            >
            MINIIIIZCAR
            </h1>

            <p>

            Créateur • Artiste • Pilote

            </p>

            </div>


            <div
            style={{
            marginTop:"20px",
            border:"1px solid cyan",
            padding:"20px",
            borderRadius:"25px"
            }}
            >

              <h2>

              BIO

              </h2>

              <p>

              Passionné de création,
              vitesse et univers immersifs.

              Je construis Nomad GP,
              Official Park et Miniiiizcar.

              </p>

            </div>

          </div>


          {/* DROITE */}

          <div>

            {menu.map(item=>(

              <div
              key={item}
              style={{
              background:"#22d3ee",
              color:"black",
              marginBottom:"20px",
              padding:"30px",
              borderRadius:"999px",
              fontSize:"30px",
              fontWeight:"bold",
              textAlign:"center"
              }}
              >

              {item}

              </div>

            ))}

          </div>

        </div>

      </div>

    </div>
  )
}