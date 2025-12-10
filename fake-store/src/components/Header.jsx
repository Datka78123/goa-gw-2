import Georgia from "../assets/language/georgia.png"
import English from "../assets/language/united-states.png"
import { useState } from "react"
import { useNavigate } from "react-router-dom"
import Login from "./Login"


export default function Header({ language, setLanguage }) {
    const [loginStatus, setLoginStatus] = useState(false)
    const nav = useNavigate()
    

    return (
        <>
            <header className="fixed z-30 w-full h-auto py-6 top-0 left-0 bg-white border-b border-b-solid border-b-[rgba(0,0,0,0.1)]">
                <div className="container mx-auto w-full max-w-[90%] sm:max-w-[90%] md:max-w-[80%] lg:max-w-[80%] flex items-center justify-between">
                    <a href="/" className="text-black text-2xl fira-caps font-bold">
                        Fake Store
                    </a>

                        <form className="relative w-[400px]">
                            <input className="w-full bg-white border border-solid border-[rgba(0,0,0,0.1)] px-4 py-2 rounded-full focus:outline-2 focus:outline-offset-2 focus:outline-amber-600 fira font-normal" type="search" placeholder={language === true ? "საიტზე ძიება..." : "Search..."} />
                            <button className="absolute right-1.5 top-[5px] cursor-pointer text-white w-8 h-8 rounded-full bg-amber-600 hover:bg-amber-500">
                                <i className="fa-solid fa-magnifying-glass"></i>
                            </button>
                        </form>

                    <nav>
                        <ul className="flex items-center gap-4">
                            <li>
                                <button className="w-10 h-10 rounded-full bg-white border border-solid border-[rgba(0,0,0,0.1)]">
                                    <i className="fa-solid fa-cart-shopping text-"></i>
                                </button>
                            </li>
                            <li>
                                <button onClick={() => nav("/wishlist")} className="w-10 h-10 rounded-full bg-white border border-solid border-[rgba(0,0,0,0.1)]">
                                    <i className="fa-solid fa-heart text-"></i>
                                </button>
                            </li>
                            <li>
                                <button onClick={() => setLoginStatus(true)} className="flex items-center gap-2 fira-caps bg-amber-600 hover:bg-amber-500 text-white cursor-pointer rounded-full font-bold px-4 py-2">
                                    <i className="fa-regular fa-circle-user"></i> {language === true ? "შესვლა" : "Login"}
                                </button>
                            </li>
                            <li>
                                <button onClick={() => setLanguage(!language)} className="relative w-7 h-7">
                                    <img className="w-full h-full" src={language === true ? English : Georgia}></img>
                                </button>
                            </li>
                        </ul>
                    </nav>
                </div>
            </header>

            <Login language={language} loginStatus={loginStatus} setLoginStatus={setLoginStatus} />
        </>
    )
}