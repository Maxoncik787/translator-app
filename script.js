const input = document.getElementById('input');


const translateBtn = document.getElementById('translateBtn');


const output = document.getElementById('output');

const email = "mteleutsa558n@ozernesc.com";

async function translateText() {
    try {
       
        const text = input.value.trim();

        if (!text) {
            output.textContent = "Будь ласка, введіть текст для перекладу.";
            return;
        }

       
        const safeText = encodeURIComponent(text);

        
        const url = `https://api.mymemory.translated.net/get?q=${safeText}&langpair=uk|en&de=${email}`;

        
        const response = await fetch(url);
        const data = await response.json();

       
        output.textContent = data.responseData.translatedText;

    } catch (error) {
        console.error("Помилка перекладу:", error);
        output.textContent = "Сталася помилка при перекладі. Спробуйте пізніше.";
    }
}
translateBtn.addEventListener('click', translateText);