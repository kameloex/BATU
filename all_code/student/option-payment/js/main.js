// نظام دفع مصروفات الجامعة - JavaScript الرئيسي

// تهيئة Local Storage عند تحميل الصفحة
document.addEventListener('DOMContentLoaded', function() {
    // إنشاء مخازن البيانات إذا لم تكن موجودة
    if (!localStorage.getItem('universityFees')) {
        localStorage.setItem('universityFees', JSON.stringify([]));
    }
    
    if (!localStorage.getItem('idCardFees')) {
        localStorage.setItem('idCardFees', JSON.stringify([]));
    }
    
    if (!localStorage.getItem('msFees')) {
        localStorage.setItem('msFees', JSON.stringify([]));
    }
    
    if (!localStorage.getItem('courseFees')) {
        localStorage.setItem('courseFees', JSON.stringify([]));
    }
    
    if (!localStorage.getItem('otherFees')) {
        localStorage.setItem('otherFees', JSON.stringify([]));
    }
    
    // تحميل البيانات في الجداول إذا كنا في صفحة الإدارة
    if (document.getElementById('universityFeesTable')) {
        loadTableData('universityFees', 'universityFeesTable');
    }
    
    if (document.getElementById('idCardFeesTable')) {
        loadTableData('idCardFees', 'idCardFeesTable');
    }
    
    if (document.getElementById('msFeesTable')) {
        loadTableData('msFees', 'msFeesTable');
    }
    
    if (document.getElementById('courseFeesTable')) {
        loadTableData('courseFees', 'courseFeesTable');
    }
    
    if (document.getElementById('otherFeesTable')) {
        loadTableData('otherFees', 'otherFeesTable');
    }
});

// دالة لتحميل بيانات الجدول من Local Storage
function loadTableData(storageKey, tableId) {
    const tableBody = document.querySelector(`#${tableId} tbody`);
    const data = JSON.parse(localStorage.getItem(storageKey)) || [];
    
    // مسح محتوى الجدول الحالي
    tableBody.innerHTML = '';
    
    // إضافة الصفوف الجديدة
    data.forEach((item, index) => {
        const row = document.createElement('tr');
        
        // إنشاء خلايا الجدول بناءً على نوع البيانات
        if (storageKey === 'universityFees') {
            row.innerHTML = `
                <td>${index + 1}</td>
                <td>${item.id}</td>
                <td>${item.name}</td>
                <td>${item.faculty}</td>
                <td>${item.department}</td>
                <td>${item.academicYear}</td>
                <td>${item.amount} جنيه</td>
                <td>${item.date}</td>
            `;
        } else if (storageKey === 'idCardFees' || storageKey === 'msFees') {
            row.innerHTML = `
                <td>${index + 1}</td>
                <td>${item.id}</td>
                <td>${item.name}</td>
                <td>${item.faculty}</td>
                <td>${item.department}</td>
                <td>${item.amount} جنيه</td>
                <td>${item.date}</td>
            `;
        } else if (storageKey === 'courseFees') {
            row.innerHTML = `
                <td>${index + 1}</td>
                <td>${item.id}</td>
                <td>${item.name}</td>
                <td>${item.faculty}</td>
                <td>${item.department}</td>
                <td>${item.courseName}</td>
                <td>${item.amount} جنيه</td>
                <td>${item.date}</td>
            `;
        } else if (storageKey === 'otherFees') {
            row.innerHTML = `
                <td>${index + 1}</td>
                <td>${item.id}</td>
                <td>${item.name}</td>
                <td>${item.faculty}</td>
                <td>${item.department}</td>
                <td>${item.purpose}</td>
                <td>${item.amount} جنيه</td>
                <td>${item.date}</td>
            `;
        }
        
        tableBody.appendChild(row);
    });
}

// دالة لحفظ بيانات مصروفات الجامعة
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

// دالة لحفظ بيانات مصروفات الكارنيه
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

// دالة لحفظ بيانات مصروفات الـMS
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

// دالة لحفظ بيانات مصروفات الكورسات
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

// دالة لحفظ بيانات مصروفات أخرى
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

// دالة للتحقق من صحة نموذج مصروفات الجامعة
function validateUniversityForm() {
    const studentId = document.getElementById('studentId').value;
    const studentName = document.getElementById('studentName').value;
    const faculty = document.getElementById('faculty').value;
    const department = document.getElementById('department').value;
    const academicYear = document.getElementById('academicYear').value;
    const amount = document.getElementById('amount').value;
    
    if (!studentId || !studentName || !faculty || !department || !academicYear || !amount) {
        alert('يرجى ملء جميع الحقول المطلوبة');
        return false;
    }
    
    // التحقق من صحة الرقم التعريفي (يجب أن يكون رقمًا)
    if (isNaN(studentId)) {
        alert('الرقم التعريفي يجب أن يكون رقمًا');
        return false;
    }
    
    // التحقق من صحة المبلغ (يجب أن يكون رقمًا موجبًا)
    if (isNaN(amount) || parseFloat(amount) <= 0) {
        alert('المبلغ يجب أن يكون رقمًا موجبًا');
        return false;
    }
    
    return {
        id: studentId,
        name: studentName,
        faculty: faculty,
        department: department,
        academicYear: academicYear,
        amount: parseFloat(amount)
    };
}

// دالة للتحقق من صحة نموذج مصروفات الكارنيه
function validateIdCardForm() {
    const studentId = document.getElementById('studentId').value;
    const studentName = document.getElementById('studentName').value;
    const faculty = document.getElementById('faculty').value;
    const department = document.getElementById('department').value;
    const amount = document.getElementById('amount').value;
    
    if (!studentId || !studentName || !faculty || !department || !amount) {
        alert('يرجى ملء جميع الحقول المطلوبة');
        return false;
    }
    
    // التحقق من صحة الرقم التعريفي (يجب أن يكون رقمًا)
    if (isNaN(studentId)) {
        alert('الرقم التعريفي يجب أن يكون رقمًا');
        return false;
    }
    
    // التحقق من صحة المبلغ (يجب أن يكون رقمًا موجبًا)
    if (isNaN(amount) || parseFloat(amount) <= 0) {
        alert('المبلغ يجب أن يكون رقمًا موجبًا');
        return false;
    }
    
    return {
        id: studentId,
        name: studentName,
        faculty: faculty,
        department: department,
        amount: parseFloat(amount)
    };
}

// دالة للتحقق من صحة نموذج مصروفات الـMS
function validateMsForm() {
    const studentId = document.getElementById('studentId').value;
    const studentName = document.getElementById('studentName').value;
    const faculty = document.getElementById('faculty').value;
    const department = document.getElementById('department').value;
    const amount = document.getElementById('amount').value;
    
    if (!studentId || !studentName || !faculty || !department || !amount) {
        alert('يرجى ملء جميع الحقول المطلوبة');
        return false;
    }
    
    // التحقق من صحة الرقم التعريفي (يجب أن يكون رقمًا)
    if (isNaN(studentId)) {
        alert('الرقم التعريفي يجب أن يكون رقمًا');
        return false;
    }
    
    // التحقق من صحة المبلغ (يجب أن يكون رقمًا موجبًا)
    if (isNaN(amount) || parseFloat(amount) <= 0) {
        alert('المبلغ يجب أن يكون رقمًا موجبًا');
        return false;
    }
    
    return {
        id: studentId,
        name: studentName,
        faculty: faculty,
        department: department,
        amount: parseFloat(amount)
    };
}

// دالة للتحقق من صحة نموذج مصروفات الكورسات
function validateCourseForm() {
    const studentId = document.getElementById('studentId').value;
    const studentName = document.getElementById('studentName').value;
    const faculty = document.getElementById('faculty').value;
    const department = document.getElementById('department').value;
    const courseName = document.getElementById('courseName').value;
    const amount = document.getElementById('amount').value;
    
    if (!studentId || !studentName || !faculty || !department || !courseName || !amount) {
        alert('يرجى ملء جميع الحقول المطلوبة');
        return false;
    }
    
    // التحقق من صحة الرقم التعريفي (يجب أن يكون رقمًا)
    if (isNaN(studentId)) {
        alert('الرقم التعريفي يجب أن يكون رقمًا');
        return false;
    }
    
    // التحقق من صحة المبلغ (يجب أن يكون رقمًا موجبًا)
    if (isNaN(amount) || parseFloat(amount) <= 0) {
        alert('المبلغ يجب أن يكون رقمًا موجبًا');
        return false;
    }
    
    return {
        id: studentId,
        name: studentName,
        faculty: faculty,
        department: department,
        courseName: courseName,
        amount: parseFloat(amount)
    };
}

// دالة للتحقق من صحة نموذج مصروفات أخرى
function validateOtherForm() {
    const studentId = document.getElementById('studentId').value;
    const studentName = document.getElementById('studentName').value;
    const faculty = document.getElementById('faculty').value;
    const department = document.getElementById('department').value;
    const purpose = document.getElementById('purpose').value;
    const amount = document.getElementById('amount').value;
    
    if (!studentId || !studentName || !faculty || !department || !purpose || !amount) {
        alert('يرجى ملء جميع الحقول المطلوبة');
        return false;
    }
    
    // التحقق من صحة الرقم التعريفي (يجب أن يكون رقمًا)
    if (isNaN(studentId)) {
        alert('الرقم التعريفي يجب أن يكون رقمًا');
        return false;
    }
    
    // التحقق من صحة المبلغ (يجب أن يكون رقمًا موجبًا)
    if (isNaN(amount) || parseFloat(amount) <= 0) {
        alert('المبلغ يجب أن يكون رقمًا موجبًا');
        return false;
    }
    
    return {
        id: studentId,
        name: studentName,
        faculty: faculty,
        department: department,
        purpose: purpose,
        amount: parseFloat(amount)
    };
}

// دالة لتحديث قائمة الأقسام بناءً على الكلية المختارة
function updateDepartments() {
    const faculty = document.getElementById('faculty').value;
    const departmentSelect = document.getElementById('department');
    
    // مسح الخيارات الحالية
    departmentSelect.innerHTML = '<option value="" disabled selected>اختر القسم</option>';
    
    // إضافة الأقسام بناءً على الكلية المختارة
    if (faculty === 'كلية تكنولوجيا الصناعة والطاقة') {
        const departments = [
            'قسم تكنولوجيا السكك الحديدية',
            'قسم تكنولوجيا الجرارات والمعدات الزراعية',
            'قسم تكنولوجيا الغزل والنسيج',
            'قسم تكنولوجيا الصناعات الغذائية',
            'قسم تكنولوجيا التصنيع الميكانيكي',
            'قسم تكنولوجيا الطاقة الجديدة والمتجددة',
            'قسم تكنولوجيا النقل البحري والموانئ'
        ];
        
        departments.forEach(dept => {
            const option = document.createElement('option');
            option.value = dept;
            option.textContent = dept;
            departmentSelect.appendChild(option);
        });
    } else if (faculty === 'كلية تكنولوجيا العلوم الصحية التطبيقية') {
        const departments = [
            'قسم تكنولوجيا الصناعات الدوائية',
            'قسم تكنولوجيا إدارة المعلومات الصحية',
            'قسم تكنولوجيا مساعد تمريض',
            'قسم تكنولوجيا تركيبات الأسنان'
        ];
        
        departments.forEach(dept => {
            const option = document.createElement('option');
            option.value = dept;
            option.textContent = dept;
            departmentSelect.appendChild(option);
        });
    } else if (faculty === 'كلية تكنولوجيا المعلومات والاتصالات') {
        const departments = [
            'قسم تكنولوجيا المعلومات',
            'قسم الاتصالات الرقمية',
            'قسم الذكاء الاصطناعي',
            'قسم الشبكات'
        ];
        
        departments.forEach(dept => {
            const option = document.createElement('option');
            option.value = dept;
            option.textContent = dept;
            departmentSelect.appendChild(option);
        });
    }
}

// دالة لتحميل بيانات الكورسات
function loadCourses() {
    // بيانات الكورسات (يمكن استبدالها بطلب API في المستقبل)
    const courses = [
        {
            id: 1,
            name: 'برمجة تطبيقات الويب',
            description: 'تعلم تطوير تطبيقات الويب باستخدام HTML, CSS, JavaScript',
            image: '../images/web-dev.jpg',
            price: 1500
        },
        {
            id: 2,
            name: 'قواعد البيانات المتقدمة',
            description: 'دورة متقدمة في تصميم وإدارة قواعد البيانات',
            image: '../images/database.jpg',
            price: 1200
        },
        {
            id: 3,
            name: 'الذكاء الاصطناعي وتعلم الآلة',
            description: 'مقدمة في الذكاء الاصطناعي وتقنيات تعلم الآلة',
            image: '../images/ai.jpg',
            price: 2000
        },
        {
            id: 4,
            name: 'تصميم الشبكات',
            description: 'تعلم تصميم وإدارة شبكات الحاسوب',
            image: '../images/network.jpg',
            price: 1800
        },
        {
            id: 5,
            name: 'تطوير تطبيقات الهاتف المحمول',
            description: 'تعلم تطوير تطبيقات الهاتف المحمول لنظامي Android و iOS',
            image: '../images/mobile.jpg',
            price: 1700
        },
        {
            id: 6,
            name: 'أمن المعلومات',
            description: 'دورة في أساسيات أمن المعلومات وحماية البيانات',
            image: '../images/security.jpg',
            price: 1900
        }
    ];
    
    const courseContainer = document.getElementById('courseContainer');
    
    // مسح المحتوى الحالي
    courseContainer.innerHTML = '';
    
    // إضافة بطاقات الكورسات
    courses.forEach(course => {
        const courseCard = document.createElement('div');
        courseCard.className = 'course-card';
        courseCard.innerHTML = `
            <img src="${course.image}" alt="${course.name}" class="course-card-img">
            <div class="course-card-body">
                <h3 class="course-card-title">${course.name}</h3>
                <p class="course-card-text">${course.description}</p>
                <div class="course-card-price">${course.price} جنيه</div>
                <button class="btn btn-primary w-100" onclick="selectCourse('${course.name}', ${course.price})">اختيار الكورس</button>
            </div>
        `;
        
        courseContainer.appendChild(courseCard);
    });
}

// دالة لاختيار كورس
function selectCourse(courseName, price) {
    // تخزين معلومات الكورس المختار
    localStorage.setItem('selectedCourse', JSON.stringify({
        name: courseName,
        price: price
    }));
    
    // الانتقال إلى صفحة نموذج الكورس
    window.location.href = 'course-form.html';
}

// دالة لتحميل معلومات الكورس المختار
function loadSelectedCourse() {
    const selectedCourse = JSON.parse(localStorage.getItem('selectedCourse'));
    
    if (selectedCourse) {
        document.getElementById('courseName').value = selectedCourse.name;
        document.getElementById('amount').value = selectedCourse.price;
    }
}

// دالة للانتقال إلى صفحة الدفع
function proceedToPayment() {
    // تخزين بيانات النموذج مؤقتًا
    const formType = document.getElementById('formType').value;
    
    let formData;
    
    if (formType === 'university') {
        formData = validateUniversityForm();
    } else if (formType === 'idCard') {
        formData = validateIdCardForm();
    } else if (formType === 'ms') {
        formData = validateMsForm();
    } else if (formType === 'course') {
        formData = validateCourseForm();
    } else if (formType === 'other') {
        formData = validateOtherForm();
    }
    
    if (formData) {
        // تخزين البيانات مؤقتًا
        localStorage.setItem('tempFormData', JSON.stringify({
            type: formType,
            data: formData
        }));
        
        // الانتقال إلى صفحة الدفع
        window.location.href = '../pages/payment.html';
    }
}

// دالة لتحميل بيانات النموذج المؤقتة في صفحة الدفع
function loadTempFormData() {
    const tempData = JSON.parse(localStorage.getItem('tempFormData'));
    
    if (tempData) {
        document.getElementById('amount').value = tempData.data.amount;
    }
}

// دالة لمعالجة الدفع
function processPayment() {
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
            document.getElementById('paidAmount').textContent = tempData.data.amount;
            document.getElementById('transactionId').textContent = generateTransactionId();
            document.getElementById('transactionDate').textContent = new Date().toLocaleDateString('ar-EG');
            
            // عرض النافذة المنبثقة
            const paymentSuccessModal = new bootstrap.Modal(document.getElementById('paymentSuccessModal'));
            paymentSuccessModal.show();
            
            // إضافة مستمع حدث لإغلاق النافذة المنبثقة
            document.getElementById('paymentSuccessModal').addEventListener('hidden.bs.modal', function () {
                // العودة إلى الصفحة الرئيسية
                window.location.href = '../index.html';
            });
        }
    }
}

// دالة لإنشاء معرف فريد للمعاملة
function generateTransactionId() {
    const timestamp = Date.now().toString(36);
    const randomStr = Math.random().toString(36).substr(2, 5);
    return 'TXN_' + timestamp + randomStr;
}
