const Layout = ({children}:{children:React.ReactNode}) => {
    return (
        <div>
            <h1>Dashboard Navbar</h1>
            <hr />
            {children}

        </div>
    );
};

export default Layout;

