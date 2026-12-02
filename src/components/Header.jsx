function Header() {
  return (
    <header>
      <div className="content-header">
        <img src="/assets/iteration-1/logo.svg" alt="Teknolojik Yemekler" />
        <nav className="breadcrumb">
          <ul className="nav-list">
            <li>
              <a href="/">Ana Sayfa</a>
            </li>
            <li>Sipariş Oluştur</li>
          </ul>
        </nav>
      </div>
    </header>
  )
}

export default Header
