import { useRef, useState, useEffect } from 'react'
import { ToastContainer, toast } from 'react-toastify';

const Manager = () => {

    const ref = useRef()
    const ref2 = useRef()
    const passref = useRef()
    const [form, setform] = useState({ site: "", username: "", pass: "", sitename: "" })
    const [passArray, setpassArray] = useState([])
    const [updis, setupdis] = useState(false)
    const [savedis, setsavedis] = useState(true)
    const [current, setcurrent] = useState(null)

    useEffect(() => {
        let data = fetch("http://localhost:3000")
        data.then((val) => {
            return val.json()
        }).then((val) => {
            setpassArray(val)
        })
    }, [])

    const showpass = () => {
        if (ref.current.src.includes("/icons/eyecross.png")) {
            ref.current.src = "/icons/eye.png"
            ref.current.width = 28
            ref2.current.className = "absolute right-2 top-1 cursor-pointer"
            passref.current.type = "password"
        } else {
            ref.current.src = "/icons/eyecross.png"
            ref.current.width = 26
            ref2.current.className = "absolute right-2 top-2 cursor-pointer"
            passref.current.type = "text"
        }

    }

    function isValidURL(string) {
        try {
            new URL(string);
            return true;
        } catch (_) {
            toast.warn("The URL is not valid!")
            return false;
        }
    }

    const savepass = async () => {
        let url = isValidURL(form.site)
        if (form.sitename.length > 0 && form.username.length > 0 && form.pass.length > 4 && url == true) {
            setpassArray([...passArray, form])
            const newp = await fetch("http://localhost:3000", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(form)
            });
            toast.success('Password Saved!')
            setform({ site: "", username: "", pass: "", sitename: "" })
        } else {
            if (url == true) {
                toast.warn("Please fill all credentials correctly!")
            }
        }
    }

    const delpass = async (id) => {
        let c = confirm("Do you want to delete this password?")
        if (c) {
            toast.success('Password Deleted!')
            console.log(`Password with ${id} deleted`)
            setpassArray(passArray.filter(item => item._id != id))
            const newp = await fetch(`http://localhost:3000/${id}`, {
                method: "DELETE",
                headers: { "Content-Type": "application/json" },
            });
        }
    }

    const editpass = (id) => {
        setupdis(true)
        setsavedis(false)
        setform(passArray.filter(i => i._id === id)[0])
        setpassArray(passArray.filter(item => item._id !== id));
        const toEdit = passArray.find(item => item._id === id);
        if (toEdit) {
            setcurrent(toEdit)
        }
    }

    async function update(id) {
        let url = isValidURL(form.site)
        if (form.sitename.length > 0 && form.username.length > 0 && form.pass.length > 4 && url == true) {
            let c = confirm("Do you want to save the changes?")
            if (c) {
                setupdis(false)
                setsavedis(true)
                console.log(`Password with ${id} edited`)
                setpassArray([...passArray, form])
                const response = await fetch(`http://localhost:3000/${id}`, {
                    method: "PATCH",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify(form)
                });
                toast.success("Password Edited!")
                setform({ site: "", username: "", pass: "", sitename: "" })
            }
        }
    }

    const handleChange = (e) => {
        setform({ ...form, [e.target.name]: e.target.value })
    }

    const copyText = (text) => {
        navigator.clipboard.writeText(text)
        toast.success('Copied to Clipboard')
    }

    return (
        <>
            <ToastContainer
                position="bottom-left"
                autoClose={5000}
                hideProgressBar={false}
                newestOnTop={false}
                closeOnClick={false}
                rtl={false}
                pauseOnFocusLoss
                draggable
                pauseOnHover
                theme="light"
            // transition={Bounce}
            />

            {/* <div className="absolute inset-0 -z-10 h-full w-full bg-green-50 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:14px_24px]"><div className="absolute left-0 right-0 top-0 -z-10 m-auto h-[320px] w-[320px] rounded-full bg-green-600 opacity-20 blur-[100px]"></div></div> */}

            <div className=/*"mx-auto max-w-5xl py-3 px-40 h-[87.1vh]"*/"mx-auto sm:max-w-5xl sm:px-4 md:px-10 p-3 h-auto">
                <div className="flex w-full justify-center">
                    <div className='flex items-center'>
                        <img src="/logo3.png" alt="" className='h-23' />
                        <div className="logo font-bold text-5xl">
                            Pass
                            <span className="text-green-500">OP</span>
                        </div>
                    </div>
                </div>

                <p className='text-green-800 text-lg text-center'>Your own Pasword Manager</p>

                <div className="text-black flex flex-col gap-6 items-center">

                    <div className='flex-row sm:flex gap-4 w-full'>
                        <input placeholder='Enter Website URL' value={form.site} onChange={handleChange} className='bg-white border border-green-500 w-full rounded-full py-1 px-5 mb-3 sm:mb-0' type="url" name="site" id="site" required />
                        <input placeholder='Enter Website Name' value={form.sitename} onChange={handleChange} className='bg-white border border-green-500 w-full rounded-full py-1 px-5' type="text" name="sitename" id="sitename" required />
                    </div>

                    <div className="flex flex-col sm:flex-row gap-4 w-full">

                        <input placeholder='Enter Username' value={form.username} onChange={handleChange} className='bg-white border border-green-500 w-full sm:w-[95%] rounded-full py-1 px-5' type="text" name="username" id="username" required />

                        <div className="relative w-full">
                            <input ref={passref} placeholder='Enter Password' value={form.pass} onChange={handleChange} className='bg-white border border-green-500 w-full rounded-full py-1 px-5' type="password" name="pass" id="password" required />

                            <span ref={ref2} className="absolute right-2 top-1 cursor-pointer" onClick={showpass}>
                                <img ref={ref} className='p-1' width={28} src="/icons/eye.png" alt="" />
                            </span>
                        </div>

                    </div>
                    {(savedis &&
                        <button onClick={savepass} className='flex justify-center items-center bg-green-400 rounded-full w-fit py-1 px-4 hover:bg-green-500 gap-2 cursor-pointer border border-green-900 font-bold'>
                            <lord-icon
                                src="https://cdn.lordicon.com/tsrgicte.json"
                                trigger="hover"
                                stroke="hover"
                                colors="primary:#121331,secondary:#012133">
                            </lord-icon>
                            Save Password
                        </button>
                    )}

                    {(updis &&
                        <button onClick={() => { update(current._id) }} className='flex justify-center items-center bg-green-400 rounded-full w-fit py-1 px-4 hover:bg-green-500 gap-2 cursor-pointer border border-green-900 font-bold'>
                            <lord-icon
                                src="https://cdn.lordicon.com/tsrgicte.json"
                                trigger="hover"
                                stroke="hover"
                                colors="primary:#121331,secondary:#012133">
                            </lord-icon>
                            Update Password
                        </button>
                    )}

                </div>

                <div className="pass">
                    <h2 className='font-bold text-2xl py-3'>Your Passwords</h2>
                    {passArray.length === 0 && <div className='h-[39.5vh]'>No Passwords to show</div>}
                    {passArray.length != 0 &&
                        <div className='w-full h-[39.5vh] rounded-md overflow-y-auto '>
                            <table className="table-auto w-full">
                                <thead className='bg-green-800 text-white sticky top-0 z-10'>
                                    <tr>
                                        <th className='py-2'>Site</th>
                                        <th className='py-2'>Username</th>
                                        <th className='py-2'>Password</th>
                                        <th className='py-2'>Actions</th>
                                    </tr>
                                </thead>

                                <tbody className='bg-green-100'>
                                    {passArray.map((item, index) => {
                                        return <tr key={index}>
                                            <td className='py-2 border border-white w-32'>
                                                <div className='flex justify-center items-center'>
                                                    <a href={item.site} target='_blank'>{item.sitename}</a>
                                                    <img src="/icons/copy.png" className='m-1 w-5 cursor-pointer rounded-sm hover:shadow-sm shadow-green-800' onClick={() => { copyText(item.site) }} />
                                                </div>
                                            </td>
                                            <td className='py-2 border border-white w-32'>
                                                <div className='flex justify-center items-center'>
                                                    <span>
                                                        {item.username}
                                                    </span>
                                                    <img src="/icons/copy.png" className='m-1 w-5 cursor-pointer rounded-sm hover:shadow-sm shadow-green-800' onClick={() => { copyText(item.username) }} />
                                                </div>
                                            </td>
                                            <td className='py-2 border border-white w-32'>
                                                <div className='flex justify-center items-center'>
                                                    <span>
                                                        {"* ".repeat(item.pass.length)}
                                                    </span>
                                                    <img src="/icons/copy.png" className='m-1 w-5 cursor-pointer rounded-sm hover:shadow-sm shadow-green-800' onClick={() => { copyText(item.pass) }} />
                                                </div>
                                            </td>
                                            <td className='py-2 border border-white w-15'>
                                                <div className='flex justify-center gap-4 items-center'>
                                                    <span onClick={() => { editpass(item._id) }}>
                                                        <lord-icon
                                                            src="https://cdn.lordicon.com/exymduqj.json"
                                                            trigger="hover"
                                                            stroke="bold"
                                                            state="hover-line"
                                                            style={{ "width": "25px", "height": "25px" }}>
                                                        </lord-icon>
                                                    </span>
                                                    <button onClick={() => delpass(item._id)}>
                                                        <lord-icon
                                                            src="https://cdn.lordicon.com/jzinekkv.json"
                                                            trigger="hover"
                                                            stroke="bold"
                                                            style={{ "width": "25px", "height": "25px" }}>
                                                        </lord-icon>
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    })}
                                </tbody>
                            </table>
                        </div>}

                </div>

            </div >
        </>
    )
}

export default Manager
