document.addEventListener('DOMContentLoaded', () => {

    /* ==========================================
       1. SCROLL HEADER & MOBILE MENU
       ========================================== */
    const header = document.getElementById('header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    const mobileMenuToggle = document.getElementById('mobileMenuToggle');
    const navMenu = document.getElementById('navMenu');
    mobileMenuToggle.addEventListener('click', () => {
        const isOpen = navMenu.style.display === 'flex';
        navMenu.style.display = isOpen ? 'none' : 'flex';
        mobileMenuToggle.querySelector('i').className = isOpen ? 'fa-solid fa-bars' : 'fa-solid fa-xmark';
    });

    // Handle responsiveness on resize
    window.addEventListener('resize', () => {
        if (window.innerWidth > 768) {
            navMenu.style.display = 'flex';
            mobileMenuToggle.querySelector('i').className = 'fa-solid fa-bars';
        } else {
            navMenu.style.display = 'none';
        }
    });


    /* ==========================================
       2. SEGMENT SWITCHER TABS
       ========================================== */
    const segmentTabs = document.querySelectorAll('.segment-tab');
    const segmentContents = document.querySelectorAll('.segment-content');

    segmentTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const targetSegment = tab.getAttribute('data-segment');

            // Remove active classes from all tabs
            segmentTabs.forEach(t => t.classList.remove('active'));
            // Add active class to clicked tab
            tab.classList.add('active');

            // Toggle segment content visibility
            segmentContents.forEach(content => {
                const isTarget = content.id === `segment-${targetSegment}`;
                if (isTarget) {
                    content.classList.add('active');
                } else {
                    content.classList.remove('active');
                }
            });
        });
    });


    /* ==========================================
       3. FAQ ACCORDION LOGIC
       ========================================== */
    const faqItems = document.querySelectorAll('.faq-item');

    faqItems.forEach(item => {
        const header = item.querySelector('.faq-header');
        const body = item.querySelector('.faq-body');

        header.addEventListener('click', () => {
            const isOpen = item.classList.contains('active');

            // Close all open FAQs
            faqItems.forEach(otherItem => {
                otherItem.classList.remove('active');
                otherItem.querySelector('.faq-body').style.maxHeight = null;
            });

            // Toggle clicked FAQ
            if (!isOpen) {
                item.classList.add('active');
                body.style.maxHeight = body.scrollHeight + 'px';
            }
        });
    });

    // Helper to open specific FAQ programmatically
    function openFaq(faqId) {
        const targetFaq = document.getElementById(faqId);
        if (targetFaq) {
            // Close other FAQs
            faqItems.forEach(item => {
                item.classList.remove('active');
                item.querySelector('.faq-body').style.maxHeight = null;
            });

            // Open target FAQ
            targetFaq.classList.add('active');
            const body = targetFaq.querySelector('.faq-body');
            body.style.maxHeight = body.scrollHeight + 'px';

            // Smooth scroll to element
            targetFaq.scrollIntoView({ behavior: 'smooth', block: 'center' });

            // Highlight border briefly for excellent UX visual cue
            targetFaq.style.borderColor = 'var(--color-orange-primary)';
            targetFaq.style.boxShadow = 'var(--glow-orange)';
            setTimeout(() => {
                targetFaq.style.borderColor = '';
                targetFaq.style.boxShadow = '';
            }, 2000);
        }
    }

    // Bind event on FAQ links in Segment Cards
    document.querySelectorAll('.faq-link').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const faqId = link.getAttribute('data-faq-id');
            openFaq(faqId);
        });
    });


    /* ==========================================
       4. SMART INSTANT SEARCH
       ========================================== */
    const searchInput = document.getElementById('searchInput');
    const searchSuggestions = document.getElementById('searchSuggestions');
    const searchBtn = document.getElementById('searchBtn');

    // Help Center Database Articles
    const helpArticles = [
        { id: 'faq-1', title: 'Cara membatalkan pesanan berjalan', category: 'Pelanggan - Pesanan' },
        { id: 'faq-2', title: 'Item pesanan kurang atau salah', category: 'Pelanggan - Pesanan' },
        { id: 'faq-4', title: 'Mengajukan pengembalian dana (refund)', category: 'Pelanggan - Pembayaran' },
        { id: 'faq-5', title: 'Saldo terpotong tapi pesanan gagal', category: 'Pelanggan - Pembayaran' },
        { id: 'faq-10', title: 'Skema insentif dan pencairan bonus harian', category: 'Mitra Driver - Keuangan' },
        { id: 'faq-15', title: 'Persyaratan mendaftar mitra driver baru', category: 'Mitra Driver - Akun' },
        { id: 'faq-19', title: 'Menambah menu baru atau mengubah harga', category: 'Mitra Merchant - Pengelolaan' }
    ];

    function handleSearchInput() {
        const query = searchInput.value.toLowerCase().trim();
        if (!query) {
            searchSuggestions.classList.remove('active');
            return;
        }

        const filtered = helpArticles.filter(art => 
            art.title.toLowerCase().includes(query) || 
            art.category.toLowerCase().includes(query)
        );

        if (filtered.length === 0) {
            searchSuggestions.innerHTML = `
                <div class="suggestion-item" style="cursor: default;">
                    <i class="fa-solid fa-face-frown" style="color: var(--color-text-muted);"></i>
                    <div class="suggestion-info">
                        <span class="suggestion-title">Tidak ada hasil ditemukan</span>
                        <span class="suggestion-category">Coba kata kunci lain seperti 'refund' atau 'driver'</span>
                    </div>
                </div>
            `;
        } else {
            searchSuggestions.innerHTML = filtered.map(art => `
                <div class="suggestion-item" data-target-faq="${art.id}">
                    <i class="fa-solid fa-file-invoice"></i>
                    <div class="suggestion-info">
                        <span class="suggestion-title">${art.title}</span>
                        <span class="suggestion-category">${art.category}</span>
                    </div>
                </div>
            `).join('');

            // Click listener for suggestion items
            document.querySelectorAll('.suggestion-item[data-target-faq]').forEach(item => {
                item.addEventListener('click', () => {
                    const faqId = item.getAttribute('data-target-faq');
                    searchInput.value = item.querySelector('.suggestion-title').innerText;
                    searchSuggestions.classList.remove('active');
                    openFaq(faqId);
                });
            });
        }

        searchSuggestions.classList.add('active');
    }

    searchInput.addEventListener('input', handleSearchInput);

    // Close suggestions dropdown on outside click
    document.addEventListener('click', (e) => {
        if (!e.target.closest('.search-container')) {
            searchSuggestions.classList.remove('active');
        }
    });

    // Quick links search triggers
    document.querySelectorAll('.quick-link-tag').forEach(tag => {
        tag.addEventListener('click', (e) => {
            e.preventDefault();
            const query = tag.getAttribute('data-query');
            searchInput.value = query;
            searchInput.focus();
            handleSearchInput();
        });
    });

    searchBtn.addEventListener('click', () => {
        const query = searchInput.value.toLowerCase().trim();
        if (query) {
            const match = helpArticles.find(art => art.title.toLowerCase().includes(query));
            if (match) {
                openFaq(match.id);
            } else {
                // Scroll to FAQ section if no direct match
                document.getElementById('faq').scrollIntoView({ behavior: 'smooth' });
            }
        }
    });


    /* ==========================================
       5. SIMULATED SYSTEM STATUS BOARD
       ========================================== */
    const uptimeGraph = document.getElementById('uptimeGraph');
    const totalBars = 35;

    // Generate random realistic status graph (mostly full, 1 degraded)
    for (let i = 0; i < totalBars; i++) {
        const bar = document.createElement('div');
        bar.className = 'status-graph-bar';
        
        let uptimeVal = 100;
        // Introduce small dip randomly
        if (i === 12) {
            bar.classList.add('warning');
            uptimeVal = 97.4;
            bar.style.height = '60%';
        } else if (i === 24) {
            bar.classList.add('warning');
            uptimeVal = 98.8;
            bar.style.height = '80%';
        } else {
            uptimeVal = (99.9 + Math.random() * 0.1).toFixed(2);
            bar.style.height = `${90 + Math.random() * 10}%`;
        }

        bar.setAttribute('title', `Hari ${totalBars - i} lalu: ${uptimeVal}% Operasional`);
        uptimeGraph.appendChild(bar);
    }


    /* ==========================================
       6. TICKET SUBMISSION FORM LOGIC
       ========================================== */
    const ticketForm = document.getElementById('supportTicketForm');
    const formSuccessAlert = document.getElementById('formSuccessAlert');
    const ticketRefId = document.getElementById('ticketRefId');
    const resetFormBtn = document.getElementById('resetFormBtn');
    const dragDropArea = document.getElementById('dragDropArea');
    const fileInput = document.getElementById('fileInput');
    const filePreviewContainer = document.getElementById('filePreviewContainer');
    
    let uploadedFiles = [];

    // Custom Drag & Drop File UI
    dragDropArea.addEventListener('click', () => fileInput.click());
    
    dragDropArea.addEventListener('dragover', (e) => {
        e.preventDefault();
        dragDropArea.classList.add('dragover');
    });

    dragDropArea.addEventListener('dragleave', () => {
        dragDropArea.classList.remove('dragover');
    });

    dragDropArea.addEventListener('drop', (e) => {
        e.preventDefault();
        dragDropArea.classList.remove('dragover');
        handleFiles(e.dataTransfer.files);
    });

    fileInput.addEventListener('change', () => {
        handleFiles(fileInput.files);
    });

    function handleFiles(files) {
        for (let i = 0; i < files.length; i++) {
            const file = files[i];
            if (file.size > 5 * 1024 * 1024) {
                alert(`File ${file.name} melebihi kapasitas 5MB!`);
                continue;
            }
            uploadedFiles.push(file);
        }
        renderPreviews();
    }

    function renderPreviews() {
        filePreviewContainer.innerHTML = '';
        uploadedFiles.forEach((file, index) => {
            const preview = document.createElement('div');
            preview.className = 'file-preview-item';
            preview.innerHTML = `
                <i class="fa-solid fa-file-image"></i>
                <span>${file.name.substring(0, 16)}${file.name.length > 16 ? '...' : ''}</span>
                <i class="fa-solid fa-xmark remove-file" data-index="${index}"></i>
            `;
            filePreviewContainer.appendChild(preview);
        });

        // Add delete event to remove attachments
        document.querySelectorAll('.remove-file').forEach(btn => {
            btn.addEventListener('click', () => {
                const idx = parseInt(btn.getAttribute('data-index'));
                uploadedFiles.splice(idx, 1);
                renderPreviews();
            });
        });
    }

    // Form Submission Process
    ticketForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Custom verification
        let isValid = true;
        const nameVal = document.getElementById('formName').value.trim();
        const emailVal = document.getElementById('formEmail').value.trim();
        const roleVal = document.getElementById('formRole').value;
        const topicVal = document.getElementById('formTopic').value;
        const subjectVal = document.getElementById('formSubject').value.trim();
        const msgVal = document.getElementById('formMessage').value.trim();

        // Simple validation styles toggle
        const checkField = (id, condition) => {
            const errSpan = document.getElementById(`err-${id}`);
            if (condition) {
                errSpan.style.display = 'none';
            } else {
                errSpan.style.display = 'block';
                isValid = false;
            }
        };

        checkField('formName', nameVal !== '');
        checkField('formEmail', /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal));
        checkField('formRole', roleVal !== '');
        checkField('formTopic', topicVal !== '');
        checkField('formSubject', subjectVal !== '');
        checkField('formMessage', msgVal !== '');

        if (!isValid) return;

        // Submit animation simulation & AJAX send
        const submitBtn = ticketForm.querySelector('button[type="submit"]');
        const oldContent = submitBtn.innerHTML;
        submitBtn.disabled = true;
        submitBtn.innerHTML = `<i class="fa-solid fa-circle-notch fa-spin"></i> Mengirim Tiket...`;

        // Gather Form Data
        const formData = new FormData();
        formData.append('Nama Lengkap', nameVal);
        formData.append('Email', emailVal);
        formData.append('Kategori Pengguna', roleVal);
        formData.append('Topik Masalah', topicVal);
        formData.append('Subjek', subjectVal);
        formData.append('Deskripsi Masalah', msgVal);

        // Add attachments if any
        uploadedFiles.forEach((file, index) => {
            formData.append(`Lampiran_${index + 1}`, file);
        });

        // Config FormSubmit
        formData.append('_subject', `[QuickBite Support] Tiket Baru: ${subjectVal}`);
        formData.append('_captcha', 'false'); // Disable captcha verification for seamless API flow

        // Send to FormSubmit AJAX endpoint
        fetch('https://formsubmit.co/ajax/quickbite389@gmail.com', {
            method: 'POST',
            body: formData,
            headers: {
                'Accept': 'application/json'
            }
        })
        .then(response => {
            if (response.ok) {
                return response.json();
            }
            throw new Error('Gagal mengirim ke server.');
        })
        .then(data => {
            // Generate dynamic randomized ticket Reference ID
            const randomId = Math.floor(10000 + Math.random() * 90000);
            ticketRefId.innerText = `#QB-${randomId}`;

            // Transition UI views
            ticketForm.style.display = 'none';
            formSuccessAlert.style.display = 'block';

            // Clean form inputs
            ticketForm.reset();
            uploadedFiles = [];
            renderPreviews();
            
            // Scroll to container top smoothly
            document.getElementById('ticketPanel').scrollIntoView({ behavior: 'smooth' });
        })
        .catch(err => {
            alert('Gagal mengirim tiket bantuan. Silakan coba kembali atau hubungi kami di email: quickbite389@gmail.com');
            console.error('Error submitting form:', err);
        })
        .finally(() => {
            // Restore submit button
            submitBtn.disabled = false;
            submitBtn.innerHTML = oldContent;
        });
    });

    // Reset Ticket Form to write another
    resetFormBtn.addEventListener('click', () => {
        formSuccessAlert.style.display = 'none';
        ticketForm.style.display = 'block';
    });


    /* ==========================================
       7. FLOATING LIVE CHAT BOT WIDGET (BITEBOT)
       ========================================== */
    const chatWidget = document.getElementById('chatWidget');
    const chatTrigger = document.getElementById('chatTrigger');
    const chatCloseBtn = document.getElementById('chatCloseBtn');
    const chatMessages = document.getElementById('chatMessages');
    const chatInput = document.getElementById('chatInput');
    const chatSendBtn = document.getElementById('chatSendBtn');
    const suggestedActions = document.querySelectorAll('.suggested-action-btn');

    // Toggle Chat Opening
    chatTrigger.addEventListener('click', () => {
        chatWidget.classList.toggle('active');
        // Auto scroll to latest bubble on opening
        chatMessages.scrollTop = chatMessages.scrollHeight;
    });

    chatCloseBtn.addEventListener('click', () => {
        chatWidget.classList.remove('active');
    });

    // Send user message
    function sendUserMessage(msgText) {
        if (!msgText.trim()) return;

        // Add user bubble
        appendBubble(msgText, 'user');
        chatInput.value = '';

        // Simulate chatbot reply
        showBotTypingAndReply(msgText);
    }

    function appendBubble(text, sender) {
        const bubble = document.createElement('div');
        bubble.className = `chat-bubble ${sender}`;
        bubble.innerHTML = text;
        chatMessages.appendChild(bubble);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    function showBotTypingAndReply(userQuery) {
        // Create typing indicator bubble
        const indicator = document.createElement('div');
        indicator.className = 'typing-indicator';
        indicator.id = 'typingIndicator';
        indicator.innerHTML = `
            <div class="typing-dot"></div>
            <div class="typing-dot"></div>
            <div class="typing-dot"></div>
        `;
        chatMessages.appendChild(indicator);
        chatMessages.scrollTop = chatMessages.scrollHeight;

        // Simulate AI thinking delay
        setTimeout(() => {
            // Remove typing indicator
            const currentInd = document.getElementById('typingIndicator');
            if (currentInd) currentInd.remove();

            // Formulate Bot Response
            const responseText = getBotResponse(userQuery);
            appendBubble(responseText, 'bot');
        }, 1200);
    }

    // Knowledge database matching for simulated BiteBot responses
    function getBotResponse(query) {
        const q = query.toLowerCase();

        if (q.includes('batal') || q.includes('cancel')) {
            return `Pesanan Anda dapat dibatalkan <strong>instan</strong> di aplikasi dalam waktu <strong>2 menit</strong> sejak transaksi. Lewat dari itu, mohon beritahu Driver via chat aplikasi untuk membantu mengajukan pembatalan secara manual ke restoran.`;
        }
        if (q.includes('refund') || q.includes('kembali') || q.includes('pengembalian')) {
            return `Pengembalian dana (refund) diproses instan <strong>5-10 menit</strong> jika menggunakan saldo <strong>e-wallet (BitePay)</strong>. Untuk <strong>Kartu Kredit/Debit</strong>, proses pengembalian memerlukan waktu <strong>3-7 hari kerja</strong> oleh bank Anda.`;
        }
        if (q.includes('gagal') || q.includes('bayar') || q.includes('terpotong') || q.includes('saldo')) {
            return `Jangan khawatir! Jika transaksi gagal namun saldo terpotong, sistem QuickBite akan memicu <strong>Auto-Refund otomatis dalam 30 menit</strong>. Jika saldo belum kembali setelah itu, Anda bisa mengajukan klaim di halaman <a href="#kirim-tiket" style="color: var(--color-orange-primary); text-decoration: underline;">Ajukan Tiket Bantuan</a>.`;
        }
        if (q.includes('driver') || q.includes('daftar driver') || q.includes('motor')) {
            return `Pendaftaran Mitra Driver dilakukan secara online! Unduh aplikasi <strong>QuickBite Driver</strong> di Google Play Store, masukkan KTP, SIM C, STNK aktif, serta SKCK untuk mendaftar. Tim rekrutmen kami akan melakukan verifikasi berkas dalam waktu 3 hari kerja.`;
        }
        if (q.includes('merchant') || q.includes('resto') || q.includes('toko') || q.includes('daftar resto') || q.includes('menu')) {
            return `Untuk merubah harga makanan atau menambahkan menu baru, Anda dapat mengelolanya melalui aplikasi <strong>QuickBite Merchant</strong> pada menu 'Kelola Menu'. Perubahan menu baru memerlukan persetujuan kurasi tim kami dalam waktu maksimal 2 jam.`;
        }
        if (q.includes('halo') || q.includes('hai') || q.includes('p') || q.includes('siang') || q.includes('pagi') || q.includes('sore') || q.includes('malam')) {
            return `Halo! Ada yang bisa saya bantu terkait pesanan atau pendaftaran di QuickBite? Silakan ketik kendala Anda, atau pilih topik di bawah layar chat.`;
        }
        if (q.includes('terima kasih') || q.includes('makasih') || q.includes('thanks') || q.includes('oke')) {
            return `Sama-sama! Senang bisa membantu Anda. Jika ada kendala lain, jangan ragu untuk bertanya kembali atau mengajukan tiket pengaduan resmi.`;
        }

        // Default response
        return `Maaf, saya belum mengenali kata kunci tersebut secara detail. Untuk bantuan lebih lanjut, silakan isi detail masalah Anda di formulir <a href="#kirim-tiket" style="color: var(--color-orange-primary); text-decoration: underline;">Ajukan Tiket Dukungan</a> agar agen CS kami dapat segera menghubungi Anda lewat email.`;
    }

    // Input message trigger events
    chatSendBtn.addEventListener('click', () => {
        sendUserMessage(chatInput.value);
    });

    chatInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
            sendUserMessage(chatInput.value);
        }
    });

    // Suggested action buttons event binding
    suggestedActions.forEach(btn => {
        btn.addEventListener('click', () => {
            const question = btn.getAttribute('data-question');
            sendUserMessage(question);
        });
    });

});
