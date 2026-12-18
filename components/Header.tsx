function Header() {
    return (
        <header className="w-full bg-white border-b border-gray-200">
            <div className="max-w-7xl mx-auto flex h-20 items-center justify-between px-6 md:px-16">
                {/* 왼쪽 로고 */}
                <a href="/" className="text-2xl font-bold text-neutral-900">
                    홈
                </a>

                {/* 오른쪽 메뉴 */}
                <nav className="flex items-center gap-4 md:gap-6 text-sm text-neutral-800">
                    <a href="/search" className="transition-colors hover:text-gray-400">
                        검색
                    </a>

                    <a href="/login" className="transition-colors hover:text-gray-400">
                        로그인
                    </a>

                    <a href="/cart" className="transition-colors hover:text-gray-400">
                        장바구니
                    </a>
                </nav>
            </div>
        </header>
    );
}

export default Header;
