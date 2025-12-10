import { FaInstagram,FaApple } from "react-icons/fa6";
import { FaFacebookSquare } from "react-icons/fa";

import { Link } from "react-router-dom";

function SignUp(){
    return(
        <div className="flex justify-center">
            <form action="GET" className="border p-5 px-10 bg-gray-100 rounded-sm">
                <h1 className="text-center font-bold text-[1.4rem]">Sign-Up</h1>
                <p className="text-center">if you have already account
                    <Link  to={'/login'}><span className="text-blue-600 hover:underline"> Log-in</span></Link> 
                </p>
                <div className="grid">
                    <div className="grid">
                        <label className="font-bold">Username:</label>
                        <input type="text" className="border outline-none rounded-sm px-2 py-1"/>
                    </div>
                    <div className="grid">
                        <label className="font-bold">gmail:</label>
                        <input type="text" className="border outline-none rounded-sm px-2 py-1"/>
                    </div>
                    <div className="grid">
                        <label className="font-bold">address:</label>
                        <input type="text" className="border outline-none rounded-sm px-2 py-1"/>
                    </div>
                    <div className="grid">
                        <label className="font-bold">create password:</label>
                        <input type="text" className="border outline-none rounded-sm px-2 py-1"/>
                    </div>
                    <div className="grid">
                        <label className="font-bold">confirm password:</label>
                        <input type="text" className="border outline-none rounded-sm px-2 py-1"/>
                    </div>
                    <hr className="my-4" />
                    <div>
                        <h1 className="text-center font-semibold">or sign-up with:</h1>
                        <div className="flex gap-5 justify-center">
                            <FaInstagram size={25} className="cursor-pointer"/>
                            <FaFacebookSquare size={25} className="cursor-pointer"/>
                            <FaApple size={25} className="cursor-pointer"/>
                        </div>
                        <p>by ontiniuing you agree to fakestore's <br /> <a href="#" className="text-blue-600 hover:underline"> Conditions of Use</a> and <a href="#" className="text-blue-600 hover:underline"> Privacy Notice.</a></p>
                    </div>
                </div>
            </form>
        </div>
    )
}

export default SignUp