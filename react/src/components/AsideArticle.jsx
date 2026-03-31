

const AsideArticle = ({imgUrl, alt, content})=> {

    return (
        <div>
          <img src={imgUrl} alt={alt} />
          <p>
           {content}
          </p>
        </div>
    )
};

export default AsideArticle;