export default function Page() {
    return (
        <>
            <div className="flex flex-col items-center justify-center min-h-screen py-2">

                <label htmlFor="username"></label><input name="username" type="text" />
                <label htmlFor="password"></label><input name="password" type="password" />
                <button type="submit">Login</button>

            </div>
        </>
    )
}