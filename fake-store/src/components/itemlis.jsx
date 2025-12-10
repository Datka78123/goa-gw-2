import Row from "./rows"

function Items({ language }){

    return(
        <div>
            <Row title={language === true ? "კაცის ტანსაცმელი" : "Men's Clothing"} category="men's clothing" language={language} />
            <Row title={language === true ? "ქალის ტანსაცმელი" : "Women's Clothing"} category="women's clothing" language={language} />
            <Row title={language === true ? "ელექტრონიკა" : "Electronics"} category="electronics" language={language} />
            <Row title={language === true ? "სამკაულები" : "Jewelery"} category="jewelery" language={language} />
        </div>
    )
}

export default Items