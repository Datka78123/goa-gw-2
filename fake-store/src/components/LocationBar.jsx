import { useNavigate } from "react-router-dom"



export default function LocationBar({title, language}) {
    const nav = useNavigate()
    return (
        <section className="bg-[#f4f4f4] border-b border-b-solid border-b-[rgba(0,0,0,0.1)]">
            <div className="container mx-auto w-full max-w-[90%] sm:max-w-[90%] md:max-w-[80%] lg:max-w-[80%]">
                
                <div className="flex items-center justify-between py-10">
                    <h1 className="text-2xl capitalize fira-caps font-bold">{title}</h1>

                    <div className="flex items-center gap-3">
                        <span onClick={() => nav("/")} className="cursor-pointer hover:underline hover:decoration-amber-600 text-sm capitalize fira-caps font-bold">{language === true ? "მთავარი" : "Home"}</span>
                        <span className="w-2 h-2 rounded-full bg-amber-600"></span>
                        <span className="text-amber-600 text-sm capitalize fira-caps font-bold">{title}</span>
                    </div>
                </div>

            </div>
        </section>
    )
}