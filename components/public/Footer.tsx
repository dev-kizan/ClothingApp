// A simple footer component
const Footer = () => {
    return (
        <footer className="bg-gray-900 text-white p-6 mt-auto">
            <div className="container mx-auto text-center text-sm">
                &copy; {new Date().getFullYear()} Style Vault. All rights reserved.
            </div>
        </footer>
    );
};

export default Footer;