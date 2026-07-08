// script.js

document.addEventListener("DOMContentLoaded", () => {
    const chatInput = document.querySelector(".chat-input textarea");
    const chatbox = document.querySelector(".chatbox");
    const sendButton = document.querySelector(".chat-input span"); // Send button

    // Predefined responses
    const responses = {
        "hello": "Hi there!😊 How👋 can I help you today❓",
        "hi":"Hi there! How can I help you today?",
        "how are you?": "I'm just a bot🤖, but thanks for asking🫂!",
        "what is harmonyhub?": " 😊HarmonyHub is a mental health care❤️ platform designed to support you😎😎.",
        "bye": "Catch you later! ✌️😊 I’m just a message away if you need anything! 💬✨ Stay awesome! 🌟",
        "i want to overcome addiction": "yes ofc you can do it just follow what i say",
        "i am feeling lonely": "I'm really sorry you're feeling this way. Loneliness can be tough, especially when it feels like there’s no one around who understands what you’re going through. Sometimes we experience loneliness even when we’re surrounded by people, and that can feel isolating.What’s important right now is to acknowledge how you’re feeling without judging yourself for it.",
        "how to overcome loneliness": "Acknowledge and Understand Your Feelings. Reach Out to Loved Ones. Engage in Activities You Enjoy. Practice Mindfulness or Meditation. You can checkout mindfullness tips in our app. Limit Social Media Comparison. very important talk about it",
        "i got bullied ": "I'm really sorry to hear that, . Being bullied can be incredibly painful and leave lasting emotional effects. It’s important to acknowledge that what happened to you is not your fault. You didn’t deserve to be treated that way. When you’re bullied, it can make you feel small, powerless, or even question your self-worth. But I want you to know that you are strong, and the fact that you're opening up about this is a huge step toward healing.",
        "how do i move on from bullying": "Understand It Wasn't Your Fault. Rebuild Your Self-Worth.Bullying can make you doubt yourself, but try to focus on things you love about who you are—whether it's your talents, creativity, intelligence, or kindness. Surround Yourself with Support",
        "my friends doesnt love me": "I'm really sorry to hear that you're going through friendship troubles right now. I understand how painful and confusing it can feel when relationships with friends aren't going well. Friendships are supposed to be a source of joy, and when they don’t feel that way, it can hurt deeply. Understand that your value isn't tied to external validation. You are worthy of love, success, and happiness simply because you exist. Acknowledging your inherent worth is the foundation of self-love.",
        "i dont have friends": "I'm really sorry to hear that you're going through friendship troubles right now. I understand how painful and confusing it can feel when relationships with friends aren't going well. Friendships are supposed to be a source of joy, and when they don’t feel that way, it can hurt deeply. Understand that your value isn't tied to external validation. You are worthy of love, success, and happiness simply because you exist. Acknowledging your inherent worth is the foundation of self-love.Give it Time and Space.Focus on Self-Care.Set Healthy Boundaries",
        "i m stressed about studies":"It’s completely normal to feel stressed about studies, especially when there are multiple responsibilities and high expectations involved. Here are some tips to help manage that stress:Break Down Your Tasks.Create a Study Schedule.Prioritize What’s Most Important.Practice Mindfulness or Deep Breathing. Don’t Hesitate to Ask for Help. Take Care of Your Physical Health",
        "stress":"It’s completely normal to feel stressed about studies, especially when there are multiple responsibilities and high expectations involved. Here are some tips to help manage that stress:Break Down Your Tasks.Create a Study Schedule.Prioritize What’s Most Important.Practice Mindfulness or Deep Breathing. Don’t Hesitate to Ask for Help. Take Care of Your Physical Health",
        "i have anxiety":"I'm really  sorry you're feeling this way, . Anxiety can be overwhelming, Here are some ways to manage it that might help you feel better.      1) Ground Yourself: This helps bring your mind back to the present moment.      2) Mindfulness Practice: If you'd like to talk more or focus on something that helps you relax, I'm here for you. How are you feeling right now?",
        "anxiety": "I'm really  sorry you're feeling this way, . Anxiety can be overwhelming, Here are some ways to manage it that might help you feel better.      1) Ground Yourself: This helps bring your mind back to the present moment.      2) Mindfulness Practice: If you'd like to talk more or focus on something that helps you relax, I'm here for you. How are you feeling right now?",
        "i have post-traumatic stress disorder ": "1. Grounding Techniques, 2. 😮‍💨Deep Breathing & Relaxation, 3. Support from a Trusted Person",
        "PTSD": "1. Grounding Techniques, 2. Deep Breathing & Relaxation, 3. Support from a Trusted Person",
        "why i am not anyone's favorite": " Hey! Cherished,  I hear you, and it’s okay to feel this way sometimes. But let me remind you: 🌟 You are special in your own way 💖. Being someone’s favorite doesn’t define your worth 🌷. You have so much to offer and you’re amazing just as you are ✨, You are unique, strong, and important 🦋. Don’t let this thought dim your light 🌞! Keep shining ✨, and remember: you’re enough just as you are",
        "why i don't feel confident": " Oh! Dearest, When you start doubting yourself, focus on the things you’ve already achieved 🎯 and remind yourself that growth takes time 🌱. Confidence isn’t about being perfect 💯—it’s about trusting yourself through the ups and downs 🌈.Keep going, you’ve got this! 🌻😊",
        "i am always an average": " Hey! Sweetie, being average is perfectly okay! 🌼 Everyone has their unique strengths and qualities ✨. Average doesn’t mean you’re not special 🌟; it just means you have room to grow and explore! 🌱Remember, many amazing people started from being average and worked hard to achieve their goals 🏆. It’s all about progress, not perfection 💪",
        "i am not good at anything": " Hey Precious!, it’s okay to feel that way sometimes 🌧️, but remember, everyone has something special about them! 🌟 You may not see it right now, but you have skills and qualities that make you unique 💖.Instead of focusing on what you think you're not good at, try exploring new interests or hobbies 🎨📚. Growth comes from trying new things, and it’s okay to be a beginner! 🌱",
        "i am not anyone's favorite": " Hey! Cherished,  I hear you, and it’s okay to feel this way sometimes. But let me remind you: 🌟 You are special in your own way 💖. Being someone’s favorite doesn’t define your worth 🌷. You have so much to offer and you’re amazing just as you are ✨, You are unique, strong, and important 🦋. Don’t let this thought dim your light 🌞! Keep shining ✨, and remember: you’re enough just as you are",
        "nobody loves me": "Feeling unloved can be really tough. 😔 But remember, love comes in many forms—friends, family, even pets! 🐾 You have unique qualities that make you special! 🌟 Keep being you, and don’t hesitate to connect with others. 🤝 There’s always hope for brighter days ahead! 🌞💖",
        "do you love someone": " I may not experience love, but I truly admire its power! ❤️✨ Love connects us and makes life vibrant. 🌈💖 Everyone has someone special in their life, and those connections are what make us human! 🤗💞 Who brings joy to your heart? 🌟",
        "i am introvert": "Being an introvert is wonderful! 🌼 You have the gift of introspection and creativity. 🎨✨ It’s great to embrace your nature! 🌙💖 Do you have favorite activities you love to do alone? 📖☕️",
        "introvertnees": "Set Small Goals Start with small social interactions🤝Join Groups Find a club or class that interests you! 🎨📚Practice Conversations Try chatting with friends or family to build confidence. 🌿💤Embrace Your Style Remember, it’s about being comfortable, not changing who you are! 🌈❤️",
        "how can i deal with panic attacks" : "🫣 Focus on breathing. Breathe in through your nose for 4 seconds, hold for 4, and exhale for 4. 🕰️ Ground yourself by naming 5 things you can see 👀 and 4 you can touch. ✋ You’re safe. 💚",
        "what can i do when i feel really low": "💔 Start with self-compassion. You’re doing your best! 🙏 Try talking to a friend 🗣️, writing down your thoughts 📝, or doing something you love 🎨. You’ll get through this! 🌸",
        "what are some techniques to manage stress": "🧠 Try deep breathing, journaling 📝, or taking a short walk 🚶‍♀️. You can also stretch or listen to calming music 🎧. All these help lower stress. 🌿",
        "i'm sad and don’t know why how can i feel better": "😔 It’s okay to feel sad sometimes. Try doing something you enjoy, like listening to music 🎶 or going for a walk in nature 🌳. Small steps can lift your mood! 🌈",
        "i'm feeling really anxious right now": "😟 Take a deep breath. Inhale slowly through your nose, hold for a moment, then exhale through your mouth. 🧘‍♀️ Repeat a few times. You got this! 💪",
        "how can i take better care of myself when i’m feeling down": "💖 Start with kindness. Get enough rest 🛌, eat well 🍎, and move your body 💃. Even small acts like showering 🚿 or listening to music 🎶 can lift your spirits",
        "how can I build a daily routine that supports my mental health": "📅 Keep it simple! Set small goals—like waking up at the same time ⏰, eating balanced meals 🍽️, moving your body 🏃, and making time for relaxation 🌿. Consistency is key! 🔑",
        "i'm struggling with motivation. can you give me some advice": "🏁 Start small. Break tasks into tiny steps, and celebrate each one. 🎉 Even a little progress is progress! 💪 And remember, it’s okay to take breaks. Recharge, then keep going! 🌱",
        "i feel lonely how can I connect with others": "💫 Hope can be hard to see sometimes, but it’s always there. Focus on what you can control today. One small change 🌻 can lead to big results over time. You are capable of amazing things! 🌟",
        "i'm having trouble communicating with my family what can i do": "🗣️ Try open, honest communication. Let them know how you’re feeling with “I” statements (e.g., “I feel…”). 🙋 Sometimes, writing things down 📝 or having a calm conversation helps.",
        "how can i set boundaries with people who stress me out": "✋ Boundaries are important! Practice saying no without guilt. 🙅‍♀️ Politely let them know what you’re comfortable with and stick to it. Your peace matters. 🌸",
        "what should i expect from therapy": "💬 Therapy is a safe space to talk about your feelings. Your therapist will listen without judgment and help you explore ways to cope and feel better over time. It’s like a guide on your mental health journey. 🌟",
        "how can i find a mental health professionals": "🔎 You can start by asking your doctor or searching online for local therapists. Many offer virtual sessions 💻. You could also try contacting a mental health organization for recommendations. 💬",
        "how can i improve my focus": "Improving focus can be challenging! 🌟 Try breaking your work into shorter segments with breaks in between. 🕒 Eliminate distractions and reward yourself for your progress! 🎉",
        "i feel stressed about the future": "Oh dear, it's natural to worry about the future. 🌈 Focus on what you can control today. 🌼 Take small steps toward your goals, and remember, sweetie, you’re not alone in this! 💖",
        "how do i cope with stress": "Coping with stress is essential! 🌿 Try journaling your thoughts 📝 or practicing mindfulness. 🌸 Surround yourself with supportive friends who uplift you! 🤗",
        "i feel like giving up": "Oh dear heart, I’m really sorry to hear that. 😔 It’s okay to feel this way sometimes. Take a moment to breathe and remember why you started, sweetie. You’re stronger than you think! 🌟 Keep going, and don’t hesitate to reach out for support, love! 💕",
        "i'm feeling overwhelmed": "Oh dear sweetie, it’s okay to feel overwhelmed sometimes. 💕 Take a deep breath 🌬️ and remember to break your tasks into smaller pieces. You’ve got this, darling! 🌈",
        "i can't seem to get anything done": "Oh, my sweet love, it happens to the best of us! 💖 Try creating a to-do list and tackling one task at a time. Remember, progress over perfection, darling! 🌸",
        "how can i deal with negative thoughts?": "Sweetheart, negative thoughts can be tricky. 😞 Try challenging those thoughts by focusing on the positive! 🌈 Write down things you’re grateful for. You are worthy and loved, dear! 💖",
        "what should i do if i can't sleep?": "My precious, sleepless nights can be so frustrating! 😴 Try a calming bedtime routine—reading a book or listening to soft music. 🌙 Remember, your well-being is important, love! 💖",
        "how can i find peace in chaos?": "Finding peace in chaos can be tough, darling! 🌪️ Take a moment to center yourself with deep breathing or meditation. 🧘‍♀️ Embrace small moments of calm, my sweet. You’ve got this! 🌈",
        "how do i handle criticism?": "Handling criticism can be challenging, sweetie! 💔 Try to view it as an opportunity for growth. 🌱 Remember, everyone has their own opinions, and they don’t define your worth, darling! 💖",
        "i'm worried about my relationships": "Relationships can be complex, dear! 💞 It’s important to communicate openly with your loved ones. Share your feelings and listen to theirs. You’re deserving of love and understanding, sweetie! 🌷",
        "how can i stop overthinking?": "Oh precious one, overthinking can spiral! 😟 Try grounding techniques like focusing on your breath or engaging in a hobby you love. 🌼 Remember, it’s okay to let go sometimes, my dear! 💖",
        "what can i do to strengthen my relationship?": "Sweetie, strengthening your relationship is a wonderful goal! 🌸 Spend quality time together, share your dreams, and show appreciation for each other. You both deserve a loving bond! 💕",
        "i'm struggling to trust my partner": "Oh, my darling, trust is essential in relationships. 💔 Take your time and have open conversations about your feelings. Trust can be rebuilt with patience and love! 🌈",
        "how do i deal with jealousy?": "Oh dear, jealousy can be challenging! 💚 It’s important to recognize those feelings and communicate openly with your partner. Trust in your love, and remember, you are enough, sweetie! 💖",
        "i feel guilty for needing space from my partner": "Oh, sweet heart, needing space is perfectly normal! 🌼 It’s important to recharge and take care of yourself. Communicate your needs gently, and remember, you deserve love and peace too! 💖",
        "what if my partner doesn't understand my mental health struggles?": "Oh my darling, that can be hard. 😢 Try to explain your feelings in a way they can relate to. Love, patience, and understanding go a long way in building compassion! 🌈",
        "how can i manage my own mental health in a relationship?": "Oh, my love, managing your mental health is essential! 💕 Prioritize self-care, express your feelings, and don’t hesitate to seek help when you need it. You are worthy of love and care! 🌼",
        "how can i stay motivated to study?": "My precious, motivation can be tricky! 🌼 Try setting small goals and reward yourself for each achievement. You’re doing amazing, and every little step counts! 🎉💖",
        "i feel like i'm not good at studying": "Oh, sweetie, it’s okay to feel that way sometimes! 🌼 Everyone learns at their own pace. Focus on your progress, not perfection, and keep trying! You’re doing your best, darling! 💖",
        "i'm struggling to understand the material": "Oh dear heart, that can be frustrating! 😞 Don’t hesitate to reach out to your teacher or friends for help. You’re not alone in this journey, and asking questions is a sign of strength! 💖",
        "i'm feeling unmotivated to study": "Oh, my precious, it’s okay to feel unmotivated! 💔 Try changing your study environment or setting up a study buddy session. You’re capable of great things, darling! 🌼",
        "how can i balance studying and self-care?": "Oh dear, balancing both is so important! 💕 Make sure to set aside time for self-care, like taking walks or enjoying hobbies. You deserve to feel good while you learn! 🌈",
        "how can i handle workplace stress?": "My precious, workplace stress can be tough! 🌼 Remember to take deep breaths and make time for self-care. You’re capable of handling anything that comes your way! 💖",
        "i'm struggling with work-life balance.": "Oh, sweet heart, balancing work and life is so important! 💔 Try to set clear boundaries and dedicate time for yourself and your loved ones. You deserve to enjoy both! 🌟",
        "i feel unappreciated at work": "Oh, sweetie, feeling unappreciated can be hard! 🌼 Don’t hesitate to share your feelings with your supervisor or seek feedback. You deserve to be recognized for your amazing work! 💖",
        "i'm anxious about my job performance": "Oh dear heart, it’s natural to feel anxious about performance! 😞 Focus on your strengths and the hard work you put in. You’re more capable than you realize, darling! 💖",
        "how can i improve my communication skills at work?": "Oh dear, improving communication is so valuable! 💕 Practice active listening and don’t be afraid to express your thoughts clearly. You have so much wisdom to share, darling! 🌈",





    };

    // Function to create a chat message
    function createChatMessage(message, type) {
        const chatMessage = document.createElement("li");
        chatMessage.classList.add("chat", type);
        chatMessage.innerHTML = type === "incoming" 
            ? `<span class="material-symbols-outlined">smart_toy</span><p>${message}</p>` 
            : `<p>${message}</p>`;
        chatbox.appendChild(chatMessage);
        chatbox.scrollTop = chatbox.scrollHeight; // Scroll to the bottom
    }

    // Event listener for sending a message
    sendButton.addEventListener("click", () => {
        const userMessage = chatInput.value.trim().toLowerCase(); // Get user input

        if (userMessage) {
            createChatMessage(userMessage, "outgoing"); // Show user message

            // Check if there's a predefined response
            const botResponse = responses[userMessage] || "I'm sorry, I don't understand that.";
            createChatMessage(botResponse, "incoming"); // Show bot response

            chatInput.value = ""; // Clear input field
        }
    });

    // Allow sending message by pressing Enter
    chatInput.addEventListener("keypress", (e) => {
        if (e.key === "Enter") {
            sendButton.click(); // Trigger the send button click
        }
    });
});
