class CustomHeader extends HTMLElement {
    connectedCallback() {
        this.attachShadow({ mode: 'open' });
        this.shadowRoot.innerHTML = `
            <style>
                .header-logo {
                    width: 80px;
                    height: 80px;
                }
                @media (max-width: 640px) {
                    .header-logo {
                        width: 60px;
                        height: 60px;
                    }
                }
            </style>
            <header class="bg-royal-600 text-white shadow-md">
                <div class="container mx-auto px-4 py-4 flex items-center justify-between">
                    <div class="flex items-center space-x-4">
                        <img src="http://static.photos/education/200x200/30" alt="26-Maktab Logotipi" class="header-logo rounded-full border-2 border-gold-500">
                        <div>
                            <h1 class="text-xl md:text-2xl font-bold">26-Maktab</h1>
                            <p class="text-sm md:text-base text-gold-500">Yil O'qituvchisi 2025</p>
                        </div>
                    </div>
                    <div class="hidden md:flex items-center space-x-2">
                        <i data-feather="award" class="text-gold-500"></i>
                        <span>Eng yaxshi o'qituvchini tanlang</span>
                    </div>
                </div>
            </header>
        `;
    }
}
customElements.define('custom-header', CustomHeader);

