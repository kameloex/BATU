// Language Toggle
const langButton = document.getElementById("languageButton");
const langText = document.getElementById("languageText");
const langIcon = document.getElementById("languageIcon");
langButton.addEventListener("click", () => {
  if (langText.textContent.trim() === "العربية") {
    langText.textContent = "English";
    langIcon.textContent = "🇬🇧";
  } else {
    langText.textContent = "العربية";
    langIcon.textContent = "🇪🇬";
  }
});

// Mobile Menu Toggle
const menuButton = document.getElementById("menuButton");
const popupMenu = document.getElementById("popupMenu");
const overlay = document.getElementById("overlay");
let menuOpen = false;
menuButton.addEventListener("click", () => {
  menuOpen = !menuOpen;
  if (menuOpen) {
    popupMenu.classList.remove("hidden");
    overlay.classList.remove("hidden");
  } else {
    popupMenu.classList.add("hidden");
    overlay.classList.add("hidden");
  }
});

// Hide Mobile Menu on Resize
window.addEventListener("resize", () => {
  if (window.innerWidth >= 768 && !popupMenu.classList.contains("hidden")) {
    popupMenu.classList.add("hidden");
    overlay.classList.add("hidden");
    menuOpen = false;
  }
});

// Desktop Services Menu
const servicesButton = document.getElementById("servicesButton");
const servicesMenu = document.getElementById("servicesMenu");
const arrowIcon = document.getElementById("arrowIcon");

servicesButton.addEventListener("click", () => {
  servicesMenu.classList.toggle("hidden");
  arrowIcon.classList.toggle("rotate-180");
});

// Mobile Services Menu
const mobileServicesButton = document.getElementById("mobileServicesButton");
const mobileServicesMenu = document.getElementById("mobileServicesMenu");
const mobileArrowIcon = document.getElementById("mobileArrowIcon");
mobileServicesButton.addEventListener("click", () => {
  mobileServicesMenu.classList.toggle("hidden");
  mobileArrowIcon.classList.toggle("rotate-180");
});

// Interactive Star Rating
document.addEventListener("DOMContentLoaded", () => {
  const stars = document.querySelectorAll("#starRating svg");
  stars.forEach((star) => {
    star.addEventListener("click", () => {
      star.classList.toggle("active");
    });
  });
});

///////////////////////////////////////////////////////////////////////////

const btn2 = document.querySelectorAll(
  ".faculties_departments_container .faculties_departments .btn1"
);

btn2.forEach(function (btn) {
  btn.addEventListener("click", function () {
    const currentDropdown = btn.nextElementSibling;
    const isOpening = !currentDropdown.classList.contains("show");

    btn2.forEach(function (otherBtn) {
      const dropdown = otherBtn.nextElementSibling;
      dropdown.classList.remove("show");
      dropdown.classList.add("opacity-0");
      dropdown.classList.add("max-h-0");
      dropdown.addEventListener(
        "transitionend",
        () => {
          if (!dropdown.classList.contains("show")) {
            dropdown.classList.add("hidden");
          }
        },
        { once: true }
      );

      otherBtn.querySelectorAll("i").forEach((i) => i.remove());

      const defaultIcon = document.createElement("i");
      defaultIcon.classList.add("fa-solid", "fa-chevron-down", "ml-2");
      otherBtn.appendChild(defaultIcon);
    });

    if (isOpening) {
      currentDropdown.classList.remove("hidden", "opacity-0", "max-h-0");
      void currentDropdown.offsetHeight;
      currentDropdown.classList.add("show");
    }

    btn.querySelectorAll("i").forEach((i) => i.remove());
    const newIcon = document.createElement("i");
    newIcon.classList.add(
      "fa-solid",
      isOpening ? "fa-chevron-up" : "fa-chevron-down",
      "ml-2"
    );
    btn.appendChild(newIcon);
  });
});

///////////////////////////////////////////////////////////////////////////

const searchDep = document.querySelector(
  ".header_container .search_text_container .search input"
);
const deps = document.querySelectorAll(".departments_card .texts h1");

searchDep.addEventListener("input", function () {
  let inputVal = searchDep.value;
  let loweredAndTrimmed = inputVal.trim().toLowerCase();

  deps.forEach(function (e) {
    e.parentNode.parentNode.classList.add("hidden");
  });

  deps.forEach(function (e) {
    if (
      e.textContent.toLowerCase().includes(loweredAndTrimmed) &&
      !e.parentNode.parentNode.classList.contains("filter")
    ) {
      e.parentNode.parentNode.classList.remove("hidden");
    }
  });
});

///////////////////////////////////////////////////////////////////////////

const buttons = document.querySelectorAll(".above_btns .btn");
const cards = document.querySelectorAll(".departments_card");

buttons.forEach((button) => {
  button.addEventListener("click", function () {
    cards.forEach((card) => {
      card.classList.remove("filter");
    });

    buttons.forEach((btn) => btn.classList.remove("active"));

    this.classList.add("active");

    const index = this.getAttribute("data-index");

    cards.forEach((card) => card.classList.remove("hidden"));

    if (index == 2) {
      cards.forEach((card) => {
        if (!card.classList.contains("f1")) {
          card.classList.add("hidden");
          card.classList.add("filter");
        }
      });
    } else if (index == 3) {
      cards.forEach((card) => {
        if (!card.classList.contains("f2")) {
          card.classList.add("hidden");
          card.classList.add("filter");
        }
      });
    } else if (index == 4) {
      cards.forEach((card) => {
        if (!card.classList.contains("f3")) {
          card.classList.add("hidden");
          card.classList.add("filter");
        }
      });
    }
  });
});
///////////////////////////////////////////////////////
const tab = document.getElementById("tab");
const close = document.getElementById("close");
const black = document.querySelector(".black");
const moreInfo = document.querySelectorAll(".info");
const course = document.querySelector(".course_name .name");
const para = document.querySelector(".para");
const list1 = document.querySelector(".list1");
const list2 = document.querySelector(".list2");
const list3 = document.querySelector(".list3");
const list4 = document.querySelector(".list4");

let dep1 = {
  courseName: "Software Development",
  courseTitle: `This degree offers students the opportunity to gain a deep understanding of software development, 
  programming, and computational problem-solving. It has been designed to equip students with the technical and 
  analytical skills needed to pursue careers in software engineering, application development, or emerging 
  fields such as artificial intelligence and cybersecurity.`,
  wywl: {
    li1: `Gain strong programming, algorithmic thinking, and software design skills to build efficient and scalable applications.`,
    li2: `Develop the analytical, problem-solving, and technical expertise needed to work in areas such as software engineering, systems development, AI, or data science.`,
    li3: `Understand core computing concepts including databases, networks, and operating systems, and how they integrate into real-world software solutions.`,
    li4: `Learn industry-standard tools, methodologies, and collaborative practices used in modern software development teams.`,
  },
};

let dep2 = {
  courseName: "Network",
  courseTitle: `This degree offers students the opportunity to engage in in-depth studies of computer networks, 
  communication systems, and network security. It has been designed to help students develop the technical expertise and 
  problem-solving skills required for a successful career in network administration, cybersecurity, or IT infrastructure management.`,
  wywl: {
    li1: `Gain the technical skills and theoretical knowledge required to design, implement, and manage computer networks and communication systems.`,
    li2: `Develop expertise in network protocols, routing and switching, wireless communication, and network security to solve real-world networking challenges.`,
    li3: `Understand the infrastructure behind modern data centers, cloud services, and enterprise networks.`,
    li4: `Learn to use industry-standard tools and technologies to monitor, troubleshoot, and optimize network performance.`,
  },
};

let dep3 = {
  courseName: "Artificial Intelligence",
  courseTitle: `This degree offers students the opportunity to engage in in-depth studies in machine learning, data science, 
  and intelligent systems. It has been designed to help students develop the technical and analytical skills necessary for a 
  successful career in fields such as AI research, data analytics, robotics, or intelligent software development.`,
  wywl: {
    li1: `Gain the theoretical foundations and practical skills in machine learning, neural networks, and data analysis required to build intelligent systems.`,
    li2: `Develop the problem-solving and computational thinking abilities needed to design AI solutions for real-world applications in fields such as robotics, natural language processing, and predictive analytics.`,
    li3: `Understand the ethical, social, and technological implications of deploying AI in diverse industries.`,
    li4: `Learn to work with large datasets, develop algorithms, and use AI frameworks and tools to create scalable and efficient AI models.`,
  },
};

let dep4 = {
  courseName: "Digital Communications",
  courseTitle: `This degree offers students the opportunity to engage in in-depth studies of digital communication systems, 
  signal processing, and network technologies. It has been designed to help students develop the technical and analytical skills 
  necessary for a successful career in telecommunications, wireless systems, media technology, or digital networking industries.`,
  wywl: {
    li1: `Gain the technical knowledge and practical skills required to design, implement, and analyze modern digital communication systems.`,
    li2: `Develop expertise in signal processing, data transmission, wireless technologies, and communication 
    protocols essential for careers in telecommunications and digital media industries.`,
    li3: ``,
    li4: ``,
  },
};

let dep5 = {
  courseName: "Textile Technology",
  courseTitle: `This degree offers students the opportunity to engage in in-depth studies of textile materials, 
  production processes, and innovative fabric technologies. It has been designed to help students develop the technical and 
  creative skills needed for a successful career in textile manufacturing, fashion technology, or materials research and development.`,
  wywl: {
    li1: `Gain the scientific and technical knowledge required to understand textile materials, fiber properties, and fabric manufacturing processes.`,
    li2: `Develop the practical skills and analytical tools necessary to innovate in textile design, production, quality control, and sustainable textile technologies.`,
    li3: ``,
    li4: ``,
  },
};

let dep6 = {
  courseName: "Tractor and Agricultural Equipment Technology",
  courseTitle: `This degree offers students the opportunity to engage in in-depth studies of agricultural machinery, 
  mechanical systems, and precision farming technologies. It has been designed to help students develop the technical and 
  practical skills required for a successful career in agricultural equipment design, maintenance, or farm machinery management.`,
  wywl: {
    li1: `Gain the technical knowledge required to understand the design, operation, and maintenance of tractors and agricultural machinery.`,
    li2: `Develop the practical skills needed to optimize agricultural equipment performance and implement advanced technologies in precision farming.`,
    li3: `Learn the engineering principles and problem-solving techniques needed to improve machinery efficiency, durability, and sustainability in the agricultural industry.`,
    li4: ``,
  },
};

let dep7 = {
  courseName: "Food Industry Technology",
  courseTitle: `This degree offers students the opportunity to engage in in-depth studies of food processing, quality control, 
  and food safety technologies. It has been designed to help students develop the technical and analytical 
  skills required for a successful career in food production, quality assurance, or food product development.`,
  wywl: {
    li1: `Gain the technical knowledge and practical skills required to understand food processing, preservation, and packaging technologies.`,
    li2: `Develop the analytical tools and problem-solving techniques necessary to ensure food safety, quality control, and efficiency in food production systems.`,
    li3: `Learn about the application of automation, sustainable practices, and regulatory standards in the food industry.`,
    li4: ``,
  },
};

let dep8 = {
  courseName: "Railway Technology",
  courseTitle: `This degree offers students the opportunity to engage in in-depth studies of railway systems, 
  transportation engineering, and infrastructure management. It has been designed to help students develop the 
  technical and analytical skills necessary for a successful career in railway operations, infrastructure development, or 
  transportation system optimization.`,
  wywl: {
    li1: `Gain the technical knowledge required to design, maintain, and optimize railway systems and transportation infrastructure.`,
    li2: `Develop the engineering skills and analytical tools needed to solve practical challenges in railway operations, signaling, and safety systems.`,
    li3: `Learn about the latest advancements in rail transportation technology, sustainability practices, and regulatory standards within the railway industry.`,
    li4: ``,
  },
};

let dep9 = {
  courseName: "Pharmaceutical Technology",
  courseTitle: `This degree offers students the opportunity to engage in in-depth studies of pharmaceutical manufacturing, 
  drug formulation, and quality control. It has been designed to help students develop the technical and analytical skills 
  necessary for a successful career in pharmaceutical production, regulatory affairs, or drug development.`,
  wywl: {
    li1: `Gain the technical knowledge and practical skills required to understand drug formulation, manufacturing processes, and pharmaceutical quality control.`,
    li2: `Develop the analytical tools and problem-solving techniques necessary to optimize pharmaceutical production, ensure 
    regulatory compliance, and address challenges in drug development.`,
    li3: `Learn about the application of biotechnology, drug delivery systems, and pharmaceutical innovations in improving public health.`,
    li4: ``,
  },
};

let dep10 = {
  courseName: "Dental Implant Technology",
  courseTitle: `This degree offers students the opportunity to engage in in-depth studies of dental implantology, 
  restorative dentistry, and surgical techniques. It has been designed to help students develop the technical and clinical 
  skills required for a successful career in dental implantology, prosthodontics, or dental practice management.`,
  wywl: {
    li1: `Gain the technical knowledge required to understand dental implant design, placement techniques, and materials used in restorative dentistry.`,
    li2: `Develop the practical skills and analytical tools necessary to plan, execute, and manage dental implant procedures while ensuring optimal patient outcomes.`,
    li3: `Learn about the latest advancements in implant technology, including digital imaging, 3D printing, and personalized treatment plans in dental implantology.`,
    li4: ``,
  },
};

let dep11 = {
  courseName: "Specialized Healthcare Technician",
  courseTitle: `This degree offers students the opportunity to engage in in-depth studies of medical technologies, 
  diagnostic equipment, and patient care systems. It has been designed to help students develop the technical and practical 
  skills necessary for a successful career in healthcare diagnostics, medical equipment maintenance, or specialized healthcare support roles.`,
  wywl: {
    li1: `Gain the technical knowledge and hands-on skills required to operate and maintain specialized medical equipment used in diagnostics, therapy, and patient monitoring.`,
    li2: `Develop the problem-solving abilities and analytical tools necessary to troubleshoot, calibrate, and optimize healthcare technologies to ensure patient safety and treatment effectiveness.`,
    li3: `Learn about healthcare systems, medical regulations, and patient care protocols to work efficiently in diverse healthcare settings.`,
    li4: ``,
  },
};

let dep12 = {
  courseName: "Health Informatics Management",
  courseTitle: `This degree offers students the opportunity to engage in in-depth studies of healthcare data management, 
  information systems, and health technology. It has been designed to help students develop the technical, managerial, and 
  analytical skills required for a successful career in health informatics, healthcare administration, or health IT system management.`,
  wywl: {
    li1: `Gain the technical knowledge and practical skills required to manage healthcare data, electronic health records (EHR), and health information systems.`,
    li2: `Develop the analytical tools and management expertise necessary to optimize healthcare operations, improve patient care, and ensure data security and privacy.`,
    li3: `Learn about healthcare policies, regulations, and the integration of emerging technologies to improve decision-making and efficiency in healthcare organizations.`,
    li4: ``,
  },
};

close.addEventListener("click", function () {
  tab.classList.add("hidden");
  black.classList.add("hidden");
});

moreInfo.forEach(function (e) {
  e.addEventListener("click", function () {
    let depName = e.getAttribute("data-dep");

    switch (depName) {
      case dep1.courseName:
        course.innerHTML = dep1.courseName;
        para.innerHTML = dep1.courseTitle;
        list1.innerHTML = dep1.wywl.li1;
        list2.innerHTML = dep1.wywl.li2;
        list3.innerHTML = dep1.wywl.li3;
        list4.innerHTML = dep1.wywl.li4;
        list3.classList.remove("hidden");
        list4.classList.remove("hidden");
        break;
      case dep2.courseName:
        course.innerHTML = dep2.courseName;
        para.innerHTML = dep2.courseTitle;
        list1.innerHTML = dep2.wywl.li1;
        list2.innerHTML = dep2.wywl.li2;
        list3.innerHTML = dep2.wywl.li3;
        list4.innerHTML = dep2.wywl.li4;
        list3.classList.remove("hidden");
        list4.classList.remove("hidden");
        break;
      case dep3.courseName:
        course.innerHTML = dep3.courseName;
        para.innerHTML = dep3.courseTitle;
        list1.innerHTML = dep3.wywl.li1;
        list2.innerHTML = dep3.wywl.li2;
        list3.innerHTML = dep3.wywl.li3;
        list4.innerHTML = dep3.wywl.li4;
        list3.classList.remove("hidden");
        list4.classList.remove("hidden");
        break;
      case dep4.courseName:
        course.innerHTML = dep4.courseName;
        para.innerHTML = dep4.courseTitle;
        list1.innerHTML = dep4.wywl.li1;
        list2.innerHTML = dep4.wywl.li2;
        list3.innerHTML = dep4.wywl.li3;
        list4.innerHTML = dep4.wywl.li4;
        list3.classList.add("hidden");
        list4.classList.add("hidden");
        break;
      case dep5.courseName:
        course.innerHTML = dep5.courseName;
        para.innerHTML = dep5.courseTitle;
        list1.innerHTML = dep5.wywl.li1;
        list2.innerHTML = dep5.wywl.li2;
        list3.innerHTML = dep5.wywl.li3;
        list4.innerHTML = dep5.wywl.li4;
        list3.classList.add("hidden");
        list4.classList.add("hidden");
        break;
      case dep6.courseName:
        course.innerHTML = dep6.courseName;
        para.innerHTML = dep6.courseTitle;
        list1.innerHTML = dep6.wywl.li1;
        list2.innerHTML = dep6.wywl.li2;
        list3.innerHTML = dep6.wywl.li3;
        list4.innerHTML = dep6.wywl.li4;
        list3.classList.remove("hidden");
        list4.classList.add("hidden");
        break;
      case dep7.courseName:
        course.innerHTML = dep7.courseName;
        para.innerHTML = dep7.courseTitle;
        list1.innerHTML = dep7.wywl.li1;
        list2.innerHTML = dep7.wywl.li2;
        list3.innerHTML = dep7.wywl.li3;
        list4.innerHTML = dep7.wywl.li4;
        list3.classList.remove("hidden");
        list4.classList.add("hidden");
        break;
      case dep8.courseName:
        course.innerHTML = dep8.courseName;
        para.innerHTML = dep8.courseTitle;
        list1.innerHTML = dep8.wywl.li1;
        list2.innerHTML = dep8.wywl.li2;
        list3.innerHTML = dep8.wywl.li3;
        list4.innerHTML = dep8.wywl.li4;
        list3.classList.remove("hidden");
        list4.classList.add("hidden");
        break;
      case dep9.courseName:
        course.innerHTML = dep9.courseName;
        para.innerHTML = dep9.courseTitle;
        list1.innerHTML = dep9.wywl.li1;
        list2.innerHTML = dep9.wywl.li2;
        list3.innerHTML = dep9.wywl.li3;
        list4.innerHTML = dep9.wywl.li4;
        list3.classList.remove("hidden");
        list4.classList.add("hidden");
        break;
      case dep10.courseName:
        course.innerHTML = dep10.courseName;
        para.innerHTML = dep10.courseTitle;
        list1.innerHTML = dep10.wywl.li1;
        list2.innerHTML = dep10.wywl.li2;
        list3.innerHTML = dep10.wywl.li3;
        list4.innerHTML = dep10.wywl.li4;
        list3.classList.remove("hidden");
        list4.classList.add("hidden");
        break;
      case dep11.courseName:
        course.innerHTML = dep11.courseName;
        para.innerHTML = dep11.courseTitle;
        list1.innerHTML = dep11.wywl.li1;
        list2.innerHTML = dep11.wywl.li2;
        list3.innerHTML = dep11.wywl.li3;
        list4.innerHTML = dep11.wywl.li4;
        list3.classList.remove("hidden");
        list4.classList.add("hidden");
        break;
      case dep12.courseName:
        course.innerHTML = dep12.courseName;
        para.innerHTML = dep12.courseTitle;
        list1.innerHTML = dep12.wywl.li1;
        list2.innerHTML = dep12.wywl.li2;
        list3.innerHTML = dep12.wywl.li3;
        list4.innerHTML = dep12.wywl.li4;
        list3.classList.remove("hidden");
        list4.classList.add("hidden");
        break;
    }
    tab.classList.remove("hidden");
    black.classList.remove("hidden");
  });
});
