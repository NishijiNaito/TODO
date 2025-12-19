import { useState } from "react";
import Api from "../utils/Axios.js";
import axios from "axios";

const LoginPage = ({ setToken }) => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [isRegistering, setIsRegistering] = useState(false);
    const onRegisterClick = () => {
        setIsRegistering(true);

    }


    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const response = await Api.post('/user/login', {
                username,
                password
            }, {
                //ignore errors here
                validateStatus: () => true
            });
            if (response.data && response.data.token) {
                const token = response.data.token;
                console.log("Login successful, token:", token);
                axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
                localStorage.setItem('token', token);
                setToken(token);
            } else {
                setError('ชื่อผู้ใช้หรือรหัสผ่านไม่ถูกต้อง');


            }
        } catch (error) {
            console.error('Error during login:', error);
            alert('An error occurred. Please try again later.');
        }
    };

    return (<>{(
        !isRegistering ? (
            <div className="min-h-screen flex items-center justify-center bg-gray-100">
                <div className="bg-white p-8 rounded shadow-md w-full max-w-md">
                    {error && <div className="mb-4 text-red-500">{error}</div>}
                    <h1 className="text-2xl font-bold mb-6 text-center">เข้าสู่ระบบ</h1>
                    <form className="space-y-4" onSubmit={handleSubmit}>
                        <div>
                            <label className="block mb-1 font-medium">ชื่อผู้ใช้:</label>
                            <input
                                type="text"
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                className="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
                            />
                        </div>
                        <div>
                            <label className="block mb-1 font-medium">รหัสผ่าน:</label>
                            <input
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
                            />
                        </div>
                        <button
                            type="submit"
                            className="w-full bg-blue-500 text-white py-2 rounded hover:bg-blue-600 transition"
                        >
                            เข้าสู่ระบบ
                        </button>
                        <div className="mt-4 text-center">
                            <button
                                type="button"
                                onClick={onRegisterClick}
                                className="text-blue-500 hover:underline"
                            >
                                ลงทะเบียนผู้ใช้ใหม่
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        ) : (
            <RegisterPage onLoginClick={() => setIsRegistering(false)} />
        )
    )}</>)

}




const RegisterPage = ({ onLoginClick }) => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [email, setEmail] = useState('');
    const [error, setError] = useState('');
    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const response = await Api.post('/user/register', {
                username,
                password,
                email
            });
            console.log("Registration successful:", response.data);
            alert('ลงทะเบียนสำเร็จ! กรุณาเข้าสู่ระบบ.');
            onLoginClick();
        } catch (error) {
            console.error('Error during registration:', error);
            setError('การลงทะเบียนล้มเหลว กรุณาลองใหม่อีกครั้ง.');
        }
    }

    return (
        <>
            <div className="min-h-screen flex items-center justify-center bg-gray-100">
                <div className="bg-white p-8 rounded shadow-md w-full max-w-md">
                    {error && <div className="mb-4 text-red-500">{error}</div>}
                    <h1 className="text-2xl font-bold mb-6 text-center">ลงทะเบียน</h1>
                    <form className="space-y-4" onSubmit={handleSubmit}>
                        <div>
                            <label className="block mb-1 font-medium">ชื่อผู้ใช้:</label>
                            <input
                                type="text"
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                className="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
                            />
                        </div>
                        <div>
                            <label className="block mb-1 font-medium">รหัสผ่าน:</label>
                            <input
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
                            />
                        </div>
                        <div>
                            <label className="block mb-1 font-medium">อีเมล:</label>
                            <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
                            />
                        </div>
                        <button
                            type="submit"
                            className="w-full bg-green-500 text-white py-2 rounded hover:bg-green-600 transition"
                        >
                            ลงทะเบียน
                        </button>
                        <div className="mt-4 text-center">
                            <button
                                type="button"
                                onClick={onLoginClick}
                                className="text-blue-500 hover:underline"
                            >
                                กลับไปหน้าเข้าสู่ระบบ
                            </button>
                        </div>
                    </form>
                </div>
            </div>



        </>
    )
}

export default LoginPage