


export default function Login({ language, loginStatus, setLoginStatus }) {
    
    return (
        <div onClick={() => setLoginStatus(false)} className={`${loginStatus === true ? "flex" : "hidden"} items-center justify-center fixed z-30 w-full h-full top-0 left-0 bg-[rgba(255,255,255,0.6)] backdrop-blur-xs`}>
            <div onClick={(e) => e.stopPropagation()}  className="relative w-[30%] h-auto bg-white shadow-sm rounded-lg border border-solid border-[rgba(0,0,0,0.1)]">
                <div className="flex items-center justify-between w-full relative h-auto p-6 border-b border-b-solid border-b-[rgba(0,0,0,0.1)]">
                    <h1 className="fira-caps font-bold ">{language === true ? "შესვლა" : 'Login'}</h1>

                    <button onClick={() => setLoginStatus(false)} className="hover:rotate-360 transition duration-300 cursor-pointer">
                        <i className="fa-solid fa-xmark"></i>
                    </button>
                </div>

                <form className="px-6 py-4 flex flex-col gap-3">
                    <div className="flex flex-col gap-1">
                        <label htmlFor="" className="fira-caps font-bold">თქვენი ელ.ფოსტა</label>
                        <input type="email" className="fira outline-none text-black px-2 py-2 border border-solid border-[rgba(0,0,0,0.1)] rounded-lg shadow-sm" placeholder="მიუთითე ელ.ფოსტა ..." />
                    </div>

                    <div className="flex flex-col gap-2">
                        <label htmlFor="" className="fira-caps font-bold">თქვენი პაროლი</label>
                        <input type="password" className="fira outline-none text-black px-2 py-2 border border-solid border-[rgba(0,0,0,0.1)] rounded-lg shadow-sm" placeholder="მიუთითე პაროლი ..." />
                    </div>

                    <div className="flex flex-row gap-2">
                        <input type="checkbox" name="logincheckbox" id="logincheckbox" defaultChecked />
                        <label htmlFor="logincheckbox" className="fira-caps">დავიმახსოვრო?</label>
                    </div>

                    <button className="px-4 text-center py-2 bg-amber-600 hover:bg-amber-500 text-white transition duration-300 cursor-pointer fira-caps font-bold rounded-lg">საიტზე შესვლა</button>
                    <p className="w-full text-center fira font-normal">არ გაქვს ექაუნთი? <a href="" className="text-amber-600">რეგისტრაცია!</a></p>
                </form>
            </div>
        </div>
    )
}