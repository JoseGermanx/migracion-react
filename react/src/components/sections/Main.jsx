import Article from "../Article";

const Main = () => {


    return (
        <main className="content">
          <Article title={"Título 1"} content={"Este es el ejemplo del contenido del articulo 1."} />
          <Article title={"Título 2"} content={"Este es el ejemplo del contenido del articulo 2."} />
          <Article title={"Título 3"} content={"Este es el ejemplo del contenido del articulo 3."} />
        </main>
    )
}

export default Main;