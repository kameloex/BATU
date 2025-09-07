// نظام معالجة الدفع - JavaScript

document.addEventListener('DOMContentLoaded', function() {
    // الحصول على العناصر من DOM
    const paymentForm = document.getElementById('paymentForm');
    const cardNumberInput = document.getElementById('cardNumber');
    const cardHolderInput = document.getElementById('cardHolder');
    const expiryMonthSelect = document.getElementById('expiryMonth');
    const expiryYearSelect = document.getElementById('expiryYear');
    const cvvInput = document.getElementById('cvv');
    const amountInput = document.getElementById('amount');
    const saveCardCheckbox = document.getElementById('saveCard');
    const payButton = document.getElementById('payButton');
    const savedCardsSection = document.getElementById('savedCardsSection');
    const savedCardsList = document.getElementById('savedCardsList');
    
    // عناصر عرض البطاقة
    const cardNumberDisplay = document.getElementById('cardNumberDisplay');
    const cardHolderDisplay = document.getElementById('cardHolderDisplay');
    const monthDisplay = document.getElementById('monthDisplay');
    const yearDisplay = document.getElementById('yearDisplay');
    const cvvDisplay = document.getElementById('cvvDisplay');
    
    // عناصر النافذة المنبثقة للدفع الناجح
    const paymentSuccessModal = new bootstrap.Modal(document.getElementById('paymentSuccessModal'));
    const paidAmountElement = document.getElementById('paidAmount');
    const transactionIdElement = document.getElementById('transactionId');
    const transactionDateElement = document.getElementById('transactionDate');
    
    // تحميل البطاقات المحفوظة من Local Storage
    loadSavedCards();
    
    // تحميل بيانات النموذج المؤقتة
    loadTempFormData();
    
    // إضافة مستمعي الأحداث للمدخلات لتحديث عرض البطاقة
    cardNumberInput.addEventListener('input', function() {
        formatCardNumber();
        updateCardDisplay();
    });
    
    cardHolderInput.addEventListener('input', function() {
        updateCardDisplay();
    });
    
    expiryMonthSelect.addEventListener('change', function() {
        updateCardDisplay();
    });
    
    expiryYearSelect.addEventListener('change', function() {
        updateCardDisplay();
    });
    
    cvvInput.addEventListener('input', function() {
        updateCardDisplay();
    });
    
    // إضافة مستمع حدث لنموذج الدفع
    paymentForm.addEventListener('submit', function(event) {
        event.preventDefault();
        
        // التحقق من صحة النموذج
        if (validateForm()) {
            // معالجة الدفع
            processPayment();
        }
    });
    
    // دالة لتنسيق رقم البطاقة أثناء الكتابة
    function formatCardNumber() {
        let value = cardNumberInput.value.replace(/\D/g, '');
        let formattedValue = '';
        
        for (let i = 0; i < value.length; i++) {
            if (i > 0 && i % 4 === 0) {
                formattedValue += ' ';
            }
            formattedValue += value[i];
        }
        
        cardNumberInput.value = formattedValue;
    }
    
    // دالة لتحديث عرض البطاقة
    function updateCardDisplay() {
        // تحديث رقم البطاقة
        if (cardNumberInput.value) {
            let maskedNumber = cardNumberInput.value.replace(/\d(?=\d{4})/g, '•');
            cardNumberDisplay.textContent = maskedNumber;
        } else {
            cardNumberDisplay.textContent = '•••• •••• •••• ••••';
        }
        
        // تحديث اسم حامل البطاقة
        if (cardHolderInput.value) {
            cardHolderDisplay.textContent = cardHolderInput.value.toUpperCase();
        } else {
            cardHolderDisplay.textContent = 'YOUR NAME';
        }
        
        // تحديث تاريخ انتهاء الصلاحية
        if (expiryMonthSelect.value) {
            monthDisplay.textContent = expiryMonthSelect.value;
        } else {
            monthDisplay.textContent = 'MM';
        }
        
        if (expiryYearSelect.value) {
            yearDisplay.textContent = expiryYearSelect.value;
        } else {
            yearDisplay.textContent = 'YY';
        }
        
        // تحديث رمز CVV
        if (cvvInput.value) {
            cvvDisplay.textContent = cvvInput.value;
        } else {
            cvvDisplay.textContent = '•••';
        }
    }
    
    // دالة للتحقق من صحة النموذج
    function validateForm() {
        let isValid = true;
        
        // التحقق من رقم البطاقة
        const cardNumber = cardNumberInput.value.replace(/\s/g, '');
        if (!cardNumber) {
            showError(cardNumberInput, 'cardNumberFeedback', 'الرجاء إدخال رقم البطاقة');
            isValid = false;
        } else if (!isValidCardNumber(cardNumber)) {
            showError(cardNumberInput, 'cardNumberFeedback', 'الرجاء إدخال رقم بطاقة Visa صالح');
            isValid = false;
        } else {
            hideError(cardNumberInput, 'cardNumberFeedback');
        }
        
        // التحقق من اسم حامل البطاقة
        if (!cardHolderInput.value.trim()) {
            showError(cardHolderInput, 'cardHolderFeedback', 'الرجاء إدخال اسم حامل البطاقة');
            isValid = false;
        } else {
            hideError(cardHolderInput, 'cardHolderFeedback');
        }
        
        // التحقق من شهر انتهاء الصلاحية
        if (!expiryMonthSelect.value) {
            showError(expiryMonthSelect, 'expiryMonthFeedback', 'الرجاء اختيار الشهر');
            isValid = false;
        } else {
            hideError(expiryMonthSelect, 'expiryMonthFeedback');
        }
        
        // التحقق من سنة انتهاء الصلاحية
        if (!expiryYearSelect.value) {
            showError(expiryYearSelect, 'expiryYearFeedback', 'الرجاء اختيار السنة');
            isValid = false;
        } else {
            hideError(expiryYearSelect, 'expiryYearFeedback');
        }
        
        // التحقق من تاريخ انتهاء الصلاحية
        if (expiryMonthSelect.value && expiryYearSelect.value) {
            const currentDate = new Date();
            const currentYear = currentDate.getFullYear() % 100;
            const currentMonth = currentDate.getMonth() + 1;
            
            const selectedYear = parseInt(expiryYearSelect.value);
            const selectedMonth = parseInt(expiryMonthSelect.value);
            
            if (selectedYear < currentYear || (selectedYear === currentYear && selectedMonth < currentMonth)) {
                showError(expiryYearSelect, 'expiryYearFeedback', 'البطاقة منتهية الصلاحية');
                isValid = false;
            }
        }
        
        // التحقق من رمز CVV
        if (!cvvInput.value.trim()) {
            showError(cvvInput, 'cvvFeedback', 'الرجاء إدخال رمز CVV');
            isValid = false;
        } else if (!/^\d{3}$/.test(cvvInput.value)) {
            showError(cvvInput, 'cvvFeedback', 'يجب أن يكون رمز CVV مكونًا من 3 أرقام');
            isValid = false;
        } else {
            hideError(cvvInput, 'cvvFeedback');
        }
        
        // التحقق من المبلغ
        if (!amountInput.value) {
            showError(amountInput, 'amountFeedback', 'الرجاء إدخال مبلغ الدفع');
            isValid = false;
        } else if (parseFloat(amountInput.value) <= 0) {
            showError(amountInput, 'amountFeedback', 'يجب أن يكون المبلغ أكبر من 0');
            isValid = false;
        } else {
            hideError(amountInput, 'amountFeedback');
        }
        
        return isValid;
    }
    
    // دالة للتحقق من صحة رقم بطاقة Visa
    function isValidCardNumber(cardNumber) {
        // التحقق من أن البطاقة تبدأ بـ 4 (Visa)
        if (!cardNumber.startsWith('4')) {
            return false;
        }
        
        // التحقق من أن الطول 16 رقم
        if (cardNumber.length !== 16) {
            return false;
        }
        
        // التحقق باستخدام خوارزمية Luhn
        let sum = 0;
        let shouldDouble = false;
        
        for (let i = cardNumber.length - 1; i >= 0; i--) {
            let digit = parseInt(cardNumber.charAt(i));
            
            if (shouldDouble) {
                digit *= 2;
                if (digit > 9) {
                    digit -= 9;
                }
            }
            
            sum += digit;
            shouldDouble = !shouldDouble;
        }
        
        return sum % 10 === 0;
    }
    
    // دالة لعرض رسالة خطأ
    function showError(inputElement, feedbackId, message) {
        inputElement.classList.add('is-invalid');
        const feedbackElement = document.getElementById(feedbackId);
        feedbackElement.textContent = message;
        feedbackElement.style.display = 'block';
    }
    
    // دالة لإخفاء رسالة الخطأ
    function hideError(inputElement, feedbackId) {
        inputElement.classList.remove('is-invalid');
        const feedbackElement = document.getElementById(feedbackId);
        feedbackElement.style.display = 'none';
    }
    
    // دالة لمعالجة الدفع
    function processPayment() {
        // إظهار مؤشر التحميل
        payButton.innerHTML = '<span class="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span> جاري المعالجة...';
        payButton.disabled = true;
        
        // محاكاة تأخير معالجة الدفع
        setTimeout(function() {
            // إعادة تعيين زر الدفع
            payButton.innerHTML = 'ادفع الآن';
            payButton.disabled = false;
            
            // حفظ بيانات البطاقة إذا تم تحديد الخيار
            if (saveCardCheckbox.checked) {
                saveCardToLocalStorage();
            }
            
            // معالجة بيانات النموذج المؤقتة
            const tempData = JSON.parse(localStorage.getItem('tempFormData'));
            
            if (tempData) {
                let success = false;
                
                // حفظ البيانات في المخزن المناسب
                if (tempData.type === 'university') {
                    success = saveUniversityFees(tempData.data);
                } else if (tempData.type === 'idCard') {
                    success = saveIdCardFees(tempData.data);
                } else if (tempData.type === 'ms') {
                    success = saveMsFees(tempData.data);
                } else if (tempData.type === 'course') {
                    success = saveCourseFees(tempData.data);
                } else if (tempData.type === 'other') {
                    success = saveOtherFees(tempData.data);
                }
                
                if (success) {
                    // مسح البيانات المؤقتة
                    localStorage.removeItem('tempFormData');
                    localStorage.removeItem('selectedCourse');
                    
                    // عرض رسالة النجاح
                    paidAmountElement.textContent = tempData.data.amount;
                    transactionIdElement.textContent = generateTransactionId();
                    transactionDateElement.textContent = new Date().toLocaleDateString('ar-EG');
                    
                    // عرض النافذة المنبثقة
                    paymentSuccessModal.show();
                    
                    // إضافة مستمع حدث لإغلاق النافذة المنبثقة
                    document.getElementById('paymentSuccessModal').addEventListener('hidden.bs.modal', function () {
                        // العودة إلى الصفحة الرئيسية
                        window.location.href = '../index.html';
                    });
                }
            }
        }, 2000);
    }
    
    // دالة لحفظ بيانات البطاقة في Local Storage
    function saveCardToLocalStorage() {
        const cardNumber = cardNumberInput.value.replace(/\s/g, '');
        const lastFourDigits = cardNumber.slice(-4);
        const maskedNumber = '•••• •••• •••• ' + lastFourDigits;
        
        const cardData = {
            id: generateCardId(),
            number: maskedNumber,
            holder: cardHolderInput.value,
            expiryMonth: expiryMonthSelect.value,
            expiryYear: expiryYearSelect.value
        };
        
        let savedCards = JSON.parse(localStorage.getItem('savedCards')) || [];
        
        // التحقق من عدم وجود البطاقة مسبقاً
        const cardExists = savedCards.some(card => card.number === cardData.number);
        
        if (!cardExists) {
            savedCards.push(cardData);
            localStorage.setItem('savedCards', JSON.stringify(savedCards));
            
            // تحديث قائمة البطاقات المحفوظة
            loadSavedCards();
        }
    }
    
    // دالة لتحميل البطاقات المحفوظة من Local Storage
    function loadSavedCards() {
        const savedCards = JSON.parse(localStorage.getItem('savedCards')) || [];
        
        if (savedCards.length > 0) {
            savedCardsSection.style.display = 'block';
            savedCardsList.innerHTML = '';
            
            savedCards.forEach(card => {
                const cardElement = document.createElement('div');
                cardElement.className = 'saved-card-item';
                cardElement.innerHTML = `
                    <div class="saved-card-info">
                        <div class="saved-card-logo">
                            <i class="fab fa-cc-visa"></i>
                        </div>
                        <div>
                            <div class="saved-card-number">${card.number}</div>
                            <div class="saved-card-name">${card.holder}</div>
                            <div class="saved-card-expiry">تنتهي في: ${card.expiryMonth}/${card.expiryYear}</div>
                        </div>
                    </div>
                    <div class="saved-card-actions">
                        <button type="button" class="use-card-btn" data-card-id="${card.id}">
                            <i class="fas fa-credit-card"></i> استخدام
                        </button>
                        <button type="button" class="delete-card-btn" data-card-id="${card.id}">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                `;
                
                savedCardsList.appendChild(cardElement);
            });
            
            // إضافة مستمعي الأحداث لأزرار البطاقات المحفوظة
            addSavedCardEventListeners();
        } else {
            savedCardsSection.style.display = 'none';
        }
    }
    
    // دالة لإضافة مستمعي الأحداث لأزرار البطاقات المحفوظة
    function addSavedCardEventListeners() {
        // أزرار استخدام البطاقة
        const useCardButtons = document.querySelectorAll('.use-card-btn');
        useCardButtons.forEach(button => {
            button.addEventListener('click', function() {
                const cardId = this.getAttribute('data-card-id');
                useSavedCard(cardId);
            });
        });
        
        // أزرار حذف البطاقة
        const deleteCardButtons = document.querySelectorAll('.delete-card-btn');
        deleteCardButtons.forEach(button => {
            button.addEventListener('click', function() {
                const cardId = this.getAttribute('data-card-id');
                deleteSavedCard(cardId);
            });
        });
    }
    
    // دالة لاستخدام بطاقة محفوظة
    function useSavedCard(cardId) {
        const savedCards = JSON.parse(localStorage.getItem('savedCards')) || [];
        const selectedCard = savedCards.find(card => card.id === cardId);
        
        if (selectedCard) {
            // ملء نموذج الدفع ببيانات البطاقة المحفوظة
            const lastFourDigits = selectedCard.number.slice(-4);
            cardNumberInput.value = '•••• •••• •••• ' + lastFourDigits;
            cardHolderInput.value = selectedCard.holder;
            expiryMonthSelect.value = selectedCard.expiryMonth;
            expiryYearSelect.value = selectedCard.expiryYear;
            
            // تحديث عرض البطاقة
            updateCardDisplay();
            
            // التمرير إلى نموذج الدفع
            paymentForm.scrollIntoView({ behavior: 'smooth' });
        }
    }
    
    // دالة لحذف بطاقة محفوظة
    function deleteSavedCard(cardId) {
        let savedCards = JSON.parse(localStorage.getItem('savedCards')) || [];
        savedCards = savedCards.filter(card => card.id !== cardId);
        
        localStorage.setItem('savedCards', JSON.stringify(savedCards));
        
        // تحديث قائمة البطاقات المحفوظة
        loadSavedCards();
    }
    
    // دالة لإنشاء معرف فريد للبطاقة
    function generateCardId() {
        return 'card_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
    }
    
    // دالة لإنشاء معرف فريد للمعاملة
    function generateTransactionId() {
        const timestamp = Date.now().toString(36);
        const randomStr = Math.random().toString(36).substr(2, 5);
        return 'TXN_' + timestamp + randomStr;
    }
    
    // دالة لتحميل بيانات النموذج المؤقتة
    function loadTempFormData() {
        const tempData = JSON.parse(localStorage.getItem('tempFormData'));
        
        if (tempData) {
            amountInput.value = tempData.data.amount;
            amountInput.readOnly = true;
        }
    }
    
    // دوال حفظ البيانات (مستوردة من main.js)
    function saveUniversityFees(formData) {
        // إضافة تاريخ الدفع
        formData.date = new Date().toLocaleDateString('ar-EG');
        
        // الحصول على البيانات الحالية
        let data = JSON.parse(localStorage.getItem('universityFees')) || [];
        
        // إضافة البيانات الجديدة
        data.push(formData);
        
        // حفظ البيانات المحدثة
        localStorage.setItem('universityFees', JSON.stringify(data));
        
        return true;
    }
    
    function saveIdCardFees(formData) {
        // إضافة تاريخ الدفع
        formData.date = new Date().toLocaleDateString('ar-EG');
        
        // الحصول على البيانات الحالية
        let data = JSON.parse(localStorage.getItem('idCardFees')) || [];
        
        // إضافة البيانات الجديدة
        data.push(formData);
        
        // حفظ البيانات المحدثة
        localStorage.setItem('idCardFees', JSON.stringify(data));
        
        return true;
    }
    
    function saveMsFees(formData) {
        // إضافة تاريخ الدفع
        formData.date = new Date().toLocaleDateString('ar-EG');
        
        // الحصول على البيانات الحالية
        let data = JSON.parse(localStorage.getItem('msFees')) || [];
        
        // إضافة البيانات الجديدة
        data.push(formData);
        
        // حفظ البيانات المحدثة
        localStorage.setItem('msFees', JSON.stringify(data));
        
        return true;
    }
    
    function saveCourseFees(formData) {
        // إضافة تاريخ الدفع
        formData.date = new Date().toLocaleDateString('ar-EG');
        
        // الحصول على البيانات الحالية
        let data = JSON.parse(localStorage.getItem('courseFees')) || [];
        
        // إضافة البيانات الجديدة
        data.push(formData);
        
        // حفظ البيانات المحدثة
        localStorage.setItem('courseFees', JSON.stringify(data));
        
        return true;
    }
    
    function saveOtherFees(formData) {
        // إضافة تاريخ الدفع
        formData.date = new Date().toLocaleDateString('ar-EG');
        
        // الحصول على البيانات الحالية
        let data = JSON.parse(localStorage.getItem('otherFees')) || [];
        
        // إضافة البيانات الجديدة
        data.push(formData);
        
        // حفظ البيانات المحدثة
        localStorage.setItem('otherFees', JSON.stringify(data));
        
        return true;
    }
});
