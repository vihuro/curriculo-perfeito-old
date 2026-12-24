import { useState } from 'react';
import style from './navbar.module.css';
import Message from '../message/Message';
import { UserCircleIcon, ListIcon } from '@phosphor-icons/react';
import SideBar from '../sidebar/SideBar';

interface navBarProps {
    children: React.ReactNode;
    loading?: boolean;
    showMessage?: boolean;
    setSwhoMessage?: (state: boolean) => void
    message?: string;
    actions?: [
        {
            text: string,
            action: () => void
        },
        {
            text: string,
            action: (state: boolean) => void
        }
    ];
    typeMessage?: 'warning' | 'success' | 'error';
}

export default function NavBar({
    children,
    loading,
    showMessage,
    message,
    setSwhoMessage,
    actions,
    typeMessage
}: navBarProps) {
    const [showLogoutMenu, setShowLogoutMenu] = useState(false);
    const [isSidebarExpanded, setIsSidebarExpanded] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    const handleLogout = () => {
        // Implementar lógica de logout aqui
        console.log('User logged out');
        setShowLogoutMenu(false);
    };

    const toggleSidebar = () => {
        setIsSidebarExpanded(!isSidebarExpanded);
    };

    const toggleMobileMenu = () => {
        setIsMobileMenuOpen(!isMobileMenuOpen);
    };

    return (
        <div className={`${style.navigation} ${isSidebarExpanded ? style.expanded : ''} ${isMobileMenuOpen ? style.mobileOpen : ''}`}>
            <div className={style.header}>
                <div className={style.mobileMenuIcon} onClick={toggleMobileMenu}>
                    {/* <ListIcon size={32} color="white" weight="bold" /> */}
                </div>
                <div className={style.userProfile} onClick={() => setShowLogoutMenu(!showLogoutMenu)}>
                    <UserCircleIcon size={32} color="white" weight="fill" />
                    {showLogoutMenu && (
                        <div className={style.logoutMenu}>
                            <button onClick={handleLogout}>Sair</button>
                        </div>
                    )}
                </div>
            </div>
            <div className={style.navigation_container}>
                <SideBar isExpanded={isSidebarExpanded} toggleExpanded={toggleSidebar} isMobileMenuOpen={isMobileMenuOpen} toggleMobileMenu={toggleMobileMenu} />
            </div>
            <div className={style.body}>
                <div className={style.panel}>
                    {loading && (
                        <div className={style.loading}>

                        </div>
                    )}
                    {showMessage && setSwhoMessage && (
                        <div className={style.container_message}>
                            <Message
                                actions={actions}
                                setShowMessage={setSwhoMessage}
                                typeMessage={typeMessage}
                                text={message ?? 'Erro ao tentar analisar vaga. Tente novamente mais tarde.'}
                            />
                        </div>
                    )}
                    {children}
                </div>
            </div>
        </div>
    )
}