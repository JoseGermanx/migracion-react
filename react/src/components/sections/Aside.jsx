
import AsideArticle from "../AsideArticle"

const Aside = ()=> {
    return (
<aside className="sidebar">
          <AsideArticle imgUrl={"https://fastly.picsum.photos/id/13/2500/1667.jpg?hmac=SoX9UoHhN8HyklRA4A3vcCWJMVtiBXUg0W4ljWTor7s"} content={"Este es texto de la imagen!!"} alt={"Imagen aleatoria"} />

          <AsideArticle imgUrl={"https://fastly.picsum.photos/id/7/4728/3168.jpg?hmac=c5B5tfYFM9blHHMhuu4UKmhnbZoJqrzNOP9xjkV4w3o"} content={"Este es texto de la imagen número 2!!"} alt={"Imagen aleatoria 2"} />

          <AsideArticle imgUrl={"https://fastly.picsum.photos/id/13/2500/1667.jpg?hmac=SoX9UoHhN8HyklRA4A3vcCWJMVtiBXUg0W4ljWTor7s"} content={"Este es texto de la imagen 3!!"} alt={"Imagen aleatoria 3"} />
        </aside>
    )
};

export default Aside;