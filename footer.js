class CustomFooter extends HTMLElement {
    connectedCallback() {
        this.attachShadow({ mode: 'open' });
        this.shadowRoot.innerHTML = `
            <style>
                .footer-link:hover {
                    color: #FFD700;
                }
            </style>
            <footer class="bg-royal-600 text-white py-6">
                <div class="container mx-auto px-4">
                    <div class="flex flex-col md:flex-row justify-between items-center">
                        <div class="mb-4 md:mb-0">
                            <p class="text-sm">&copy; 2025 26-Maktab. Barcha huquqlar himoyalangan.</p>
                        </div>
                        <div class="flex space-x-4">
                            <a href="#" class="footer-link text-sm hover:underline transition">Qoidalar</a>
                            <a href="#" class="footer-link text-sm hover:underline transition">Aloqa</a>
                            <a href="#" class="footer-link text-sm hover:underline transition">Yordam</a>
                        </div>
                    </div>
                    <div class="mt-4 text-center text-xs text-gray-300">
                        <p>Bu sayt 26-Maktab tomonidan "Yil O'qituvchisi" tanlovi uchun tayyorlangan.</p>
                    </div>
                </div>
            </footer>
        `;
    }
}
customElements.define('custom-footer', CustomFooter);

