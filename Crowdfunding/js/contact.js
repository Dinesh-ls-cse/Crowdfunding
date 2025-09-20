document.addEventListener("DOMContentLoaded", () => {
    // Contact form submission
    const contactForm = document.getElementById("contact-form")
    const formMessage = document.getElementById("form-message")
  
    if (contactForm) {
      contactForm.addEventListener("submit", (e) => {
        e.preventDefault()
  
        // Get form data
        const formData = new FormData(contactForm)
  
        // Show loading state
        formMessage.innerHTML = '<div class="success-message">Sending your message...</div>'
        formMessage.style.display = "block"
  
        // Simulate form submission (replace with actual AJAX call in production)
        setTimeout(() => {
          formMessage.innerHTML =
            '<div class="success-message">Your message has been sent successfully! We\'ll get back to you soon.</div>'
          contactForm.reset()
  
          // Hide success message after 5 seconds
          setTimeout(() => {
            formMessage.style.display = "none"
          }, 5000)
        }, 1500)
  
        //  Uncomment for actual form submission
              fetch('api/contact.php', {
                  method: 'POST',
                  body: formData
              })
              .then(response => response.json())
              .then(data => {
                  if (data.success) {
                      formMessage.innerHTML = '<div class="success-message">' + data.message + '</div>';
                      contactForm.reset();
                  } else {
                      formMessage.innerHTML = '<div class="error-message">' + data.message + '</div>';
                  }
                  formMessage.style.display = 'block';
                  
                  // Hide message after 5 seconds
                  setTimeout(() => {
                      formMessage.style.display = 'none';
                  }, 5000);
              })
              .catch(error => {
                  formMessage.innerHTML = '<div class="error-message">There was an error sending your message. Please try again later.</div>';
                  formMessage.style.display = 'block';
                  console.error('Error:', error);
              });
              
      })
    }
  
    // Live chat functionality
    const startChatBtn = document.querySelector(".start-chat-btn")
    if (startChatBtn) {
      startChatBtn.addEventListener("click", () => {
        // Chat window HTML
        const chatHtml = `
                  <div class="chat-window" id="chat-window">
                      <div class="chat-header">
                          <div class="chat-title">
                              <i class="fas fa-comments"></i>
                              <span>Live Chat Support</span>
                          </div>
                          <button class="chat-close" id="close-chat"><i class="fas fa-times"></i></button>
                      </div>
                      <div class="chat-messages" id="chat-messages">
                          <div class="message agent">
                              <div class="message-content">
                                  <p>Hello! Thanks for contacting FundRaiser support. How can I help you today?</p>
                                  <span class="message-time">Just now</span>
                              </div>
                          </div>
                      </div>
                      <div class="chat-input">
                          <textarea id="chat-message-input" placeholder="Type your message here..."></textarea>
                          <button id="send-message"><i class="fas fa-paper-plane"></i></button>
                      </div>
                  </div>
              `
  
        // Create chat container if it doesn't exist
        if (!document.getElementById("chat-container")) {
          const chatContainer = document.createElement("div")
          chatContainer.id = "chat-container"
          chatContainer.innerHTML = chatHtml
          document.body.appendChild(chatContainer)
  
          // Add event listeners for chat functionality
          document.getElementById("close-chat").addEventListener("click", () => {
            document.getElementById("chat-container").remove()
          })
  
          document.getElementById("send-message").addEventListener("click", sendChatMessage)
          document.getElementById("chat-message-input").addEventListener("keypress", (e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault()
              sendChatMessage()
            }
          })
        }
      })
    }
  
    // Function to send chat message
    function sendChatMessage() {
      const messageInput = document.getElementById("chat-message-input")
      const message = messageInput.value.trim()
  
      if (message) {
        // Add user message
        const chatMessages = document.getElementById("chat-messages")
        const currentTime = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
  
        chatMessages.innerHTML += `
                  <div class="message user">
                      <div class="message-content">
                          <p>${message}</p>
                          <span class="message-time">${currentTime}</span>
                      </div>
                  </div>
              `
  
        // Clear input
        messageInput.value = ""
  
        // Scroll to bottom
        chatMessages.scrollTop = chatMessages.scrollHeight
  
        // Simulate agent response after delay
        setTimeout(() => {
          chatMessages.innerHTML += `
                      <div class="message agent">
                          <div class="message-content">
                              <p>Thanks for your message. One of our support agents will respond shortly. In the meantime, you can also check our FAQ section for common questions.</p>
                              <span class="message-time">${new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}</span>
                          </div>
                      </div>
                  `
          chatMessages.scrollTop = chatMessages.scrollHeight
        }, 1000)
      }
    }
  
    // FAQ accordion functionality
    const faqQuestions = document.querySelectorAll(".faq-question")
  
    faqQuestions.forEach((question) => {
      question.addEventListener("click", function () {
        const faqItem = this.parentElement
        const isActive = faqItem.classList.contains("active")
  
        // Close all FAQ items
        document.querySelectorAll(".faq-item").forEach((item) => {
          item.classList.remove("active")
          const toggle = item.querySelector(".faq-toggle i")
          toggle.classList.remove("fa-minus")
          toggle.classList.add("fa-plus")
        })
  
        // If the clicked item wasn't active, open it
        if (!isActive) {
          faqItem.classList.add("active")
          const toggle = this.querySelector(".faq-toggle i")
          toggle.classList.remove("fa-plus")
          toggle.classList.add("fa-minus")
        }
      })
    })
  
    // Animate elements when they come into view
    const animateOnScroll = () => {
      const elementsToAnimate = document.querySelectorAll(".animate-slide-up, .animate-fade-in")
  
      elementsToAnimate.forEach((element) => {
        const elementPosition = element.getBoundingClientRect().top
        const windowHeight = window.innerHeight
  
        if (elementPosition < windowHeight - 100) {
          element.style.opacity = "1"
          element.style.transform = "translateY(0)"
        }
      })
    }
  
    // Run animation on load and scroll
    animateOnScroll()
    window.addEventListener("scroll", animateOnScroll)
  })
  
  