import pic from "./img/hero.png"

function Hero(){
    return (
        <section className="relative z-1 bg-gray-200 mx-10 py-5 rounded-md">
            <div className="mx-7">
                <div>
                    <img src={pic} alt="hero" className="w-screen h-44 md:h-67 lg:w-290 lg:h-100 object-cover mx-auto"/>
                </div>
                <div className="text-center font-bold">
                    <h1 className="text-[3rem] ">shop with us</h1>
                    <p>for best experience</p>
                </div>
            </div>
        </section>
    );
}

export default Hero