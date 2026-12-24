import { FileText, Briefcase, ListChecks, XIcon } from '@phosphor-icons/react';
import styles from './sidebar.module.css'

interface SideBarProps {
  isExpanded: boolean;
  toggleExpanded: () => void;
  isMobileMenuOpen: boolean; // Novo prop para estado mobile
  toggleMobileMenu: () => void; // Novo prop para fechar mobile
}

export default function SideBar({ isExpanded, toggleExpanded, isMobileMenuOpen, toggleMobileMenu }: SideBarProps) {
  const styleIcon = `${isExpanded ? styles.icon : styles.icon_closed}`
 
    return (
    <div className={`${styles.sidebar} ${isExpanded ? styles.expanded : ''} ${isMobileMenuOpen ? styles.mobileOpen : ''}`}>

      <div className={styles.mobileCloseButton} onClick={toggleMobileMenu}>
        <div onClick={toggleExpanded} className={`${!isExpanded ? styles.iconX : styles.iconX_closed }`}>
            <div className={`${styleIcon}`}></div>
            <div className={`${styleIcon}`}></div>
            <div className={`${styleIcon}`}></div>
        </div>
        {/* <XIcon size={24} color="white" weight="bold" /> */}
      </div>
      <nav className={styles.navigationItems}>
        <a href="#" className={styles.navItem}>
          <FileText size={24} />
          {isExpanded && <span className={styles.navText}>Geração de Currículo</span>}
        </a>
        <a href="#" className={styles.navItem}>
          <ListChecks size={24} />
          {isExpanded && <span className={styles.navText}>Preparação para Entrevista</span>}
        </a>
        <a href="#" className={styles.navItem}>
          <Briefcase size={24} />
          {isExpanded && <span className={styles.navText}>Histórico de Candidaturas</span>}
        </a>
      </nav>
    </div>
  );
}
