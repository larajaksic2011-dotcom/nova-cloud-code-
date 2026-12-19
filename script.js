const nameInput = document.querySelector("#name-input");
const runButton = document.querySelector("#run-button");
const codeName = document.querySelector("#code-name");
const playResult = document.querySelector("#play-result");

function runGreeting() {
  const name = nameInput.value.trim() || "friend";
  codeName.textContent = name;
  playResult.textContent = `Hello, ${name}!`;
}

runButton.addEventListener("click", runGreeting);
nameInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") runGreeting();
});

const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");

menuToggle.addEventListener("click", () => {
  const open = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!open));
  menuToggle.setAttribute("aria-label", open ? "Open menu" : "Close menu");
  nav.classList.toggle("open", !open);
});

nav.addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    menuToggle.setAttribute("aria-expanded", "false");
    nav.classList.remove("open");
  }
});

const checks = [...document.querySelectorAll(".path-check")];
const progressFill = document.querySelector("#progress-fill");
const progressCount = document.querySelector("#progress-count");
const progressPercent = document.querySelector("#progress-percent");

function updateProgress() {
  const complete = checks.filter((check) => check.checked).length;
  const percent = Math.round((complete / checks.length) * 100);
  progressFill.style.width = `${percent}%`;
  progressCount.textContent = `${complete} of ${checks.length} steps complete`;
  progressPercent.textContent = `${percent}%`;
  try {
    localStorage.setItem("nova-learning-progress", JSON.stringify(checks.map((check) => check.checked)));
  } catch (error) {
    console.warn("Could not save learning progress.", error);
  }
}

try {
  const saved = JSON.parse(localStorage.getItem("nova-learning-progress") || "[]");
  if (Array.isArray(saved)) checks.forEach((check, index) => check.checked = saved[index] === true);
} catch (error) {
  console.warn("Could not restore learning progress.", error);
}

checks.forEach((check) => check.addEventListener("change", updateProgress));
updateProgress();

const answerOptions = [...document.querySelectorAll(".answer-option")];
const challengeFeedback = document.querySelector("#challenge-feedback");

answerOptions.forEach((option) => {
  option.setAttribute("aria-pressed", "false");
  option.addEventListener("click", () => {
    answerOptions.forEach((answer) => answer.setAttribute("aria-pressed", String(answer === option)));
    const isCorrect = option.dataset.answer === "4";
    challengeFeedback.classList.toggle("is-correct", isCorrect);
    challengeFeedback.classList.toggle("is-incorrect", !isCorrect);
    challengeFeedback.textContent = isCorrect
      ? "Exactly! boxes starts at 3, and 3 + 1 gives 4."
      : "Not quite. Follow the value: boxes is 3, so add 1. Try another answer.";
  });
});

const basicsLessons = {
  coding: {
    title: "What is coding?",
    intro: "Coding means writing clear instructions in a language a computer can follow. You start with a goal, write steps, and check what the computer does.",
    visual: ["Your idea", "Code instructions", "Computer result"],
    code: 'console.log("Hello, world!");',
    steps: [
      "console.log is an instruction to show something in the console.",
      "The words inside quotation marks are the message.",
      "Run the line and the computer displays Hello, world!"
    ],
    takeaway: "Think: goal → instructions → result. If the result is different than expected, investigate and try again."
  },
  variables: {
    title: "Variables: give information a name",
    intro: "A variable is a named place to keep a value. Imagine writing a label on a box so you can find what's inside later.",
    visual: ["Label: name", "Value: Mia", "Use name later"],
    code: 'const name = "Mia";\nconsole.log(name);',
    steps: [
      "const creates a named value that this example will not replace.",
      "name is the label. The equals sign assigns the text Mia to it.",
      "console.log(name) uses that label to show the stored value."
    ],
    takeaway: "A variable lets you refer to information by name instead of repeating its value."
  },
  values: {
    title: "Values: text, numbers, and true or false",
    intro: "Programs work with different kinds of information. The kind of value affects what you can sensibly do with it.",
    visual: ["Text: \"hi\"", "Number: 42", "Boolean: true"],
    code: 'const word = "hello";\nconst score = 42;\nconst isReady = true;',
    steps: [
      "Text is written inside quotation marks, like \"hello\".",
      "Numbers can be used in calculations without quotation marks.",
      "A Boolean is either true or false, useful for yes-or-no questions."
    ],
    takeaway: "First ask yourself: is this value text, a number, or a true/false answer?"
  },
  operators: {
    title: "Operators: work with values",
    intro: "Operators are symbols that tell the computer to calculate or compare values. You already know some from everyday math.",
    visual: ["3", "+", "1", "=", "4"],
    code: "const total = 3 + 1;\nconsole.log(total);",
    steps: [
      "The plus sign adds the numbers 3 and 1.",
      "The answer is saved in a variable named total.",
      "The computer displays 4 when it runs the last line."
    ],
    takeaway: "Other common operators include - for subtraction, * for multiplication, and === to compare values."
  },
  conditions: {
    title: "Conditions: let code make a choice",
    intro: "A condition is a question that can be true or false. Code can use the answer to decide which instruction should happen next.",
    visual: ["Is score ≥ 10?", "Yes → show badge", "No → keep trying"],
    code: 'const score = 12;\nif (score >= 10) {\n  console.log("You did it!");\n}',
    steps: [
      "if begins a decision and the parentheses contain the question.",
      "score >= 10 asks whether score is greater than or equal to 10.",
      "Because 12 is at least 10, the computer runs the instruction inside the braces."
    ],
    takeaway: "Conditions help a program respond differently when its information changes."
  },
  loops: {
    title: "Loops: repeat steps",
    intro: "A loop asks a computer to repeat instructions. This is helpful for doing the same kind of work several times without copying the code.",
    visual: ["Start at 1", "Repeat the step", "Stop after 3"],
    code: "for (let step = 1; step <= 3; step++) {\n  console.log(step);\n}",
    steps: [
      "The loop starts with step set to 1.",
      "It shows the current number, then adds 1 to step.",
      "It repeats while step is at most 3, then stops."
    ],
    takeaway: "A loop needs a clear stopping point. Without one, it might keep repeating."
  },
  functions: {
    title: "Functions: reusable instructions",
    intro: "A function gives a set of instructions a name. Define it once, then call it whenever you want those steps to run.",
    visual: ["Write the recipe", "Call sayHello()", "Show greeting"],
    code: 'function sayHello() {\n  console.log("Hello!");\n}\n\nsayHello();',
    steps: [
      "function starts a definition; sayHello is the function's name.",
      "The curly braces contain the instruction to show Hello!",
      "sayHello() calls the function, asking the computer to run its steps."
    ],
    takeaway: "Defining a function writes down the recipe; calling it is what runs the recipe."
  },
  debugging: {
    title: "Debugging: find and fix a problem",
    intro: "A bug is a problem in a program. Debugging is the calm process of finding clues, testing a possible fix, and checking the result.",
    visual: ["Notice a problem", "Check the clue", "Try one fix"],
    code: 'const score = 3;\nconsole.log(scor); // misspelled\nconsole.log(score); // corrected',
    steps: [
      "The variable is named score, but the second line says scor.",
      "The error message can help point out that scor has not been defined.",
      "Correct the spelling, run the code again, and check whether it behaves as expected."
    ],
    takeaway: "An error is information. Change one thing at a time so you can learn what fixed it."
  },
  web: {
    title: "How do websites work?",
    intro: "A web page often combines three kinds of code: HTML for the content, CSS for how it looks, and JavaScript for what it does.",
    visual: ["HTML: structure", "CSS: style", "JavaScript: interaction"],
    code: "<h1>Hello!</h1>\nh1 { color: purple; }\nconsole.log(\"Page loaded\");",
    steps: [
      "HTML describes elements, such as a heading.",
      "CSS selects elements and changes their appearance.",
      "JavaScript can respond to events and update a page."
    ],
    takeaway: "They have different jobs and can work together. You can learn them one at a time."
  },
  html: {
    title: "HTML: build page structure",
    intro: "HTML stands for HyperText Markup Language. It uses tags to label page content, like headings, paragraphs, images, and links.",
    visual: ["Opening tag", "Page content", "Closing tag"],
    code: "<h1>My first page</h1>\n<p>Hello, world!</p>",
    steps: [
      "<h1> marks the main heading; </h1> closes that heading.",
      "The words between the tags become visible page content.",
      "<p> and </p> mark a paragraph. Tags describe the structure to the browser."
    ],
    takeaway: "HTML is the content and structure of a web page; it is not the same thing as its styling."
  },
  css: {
    title: "CSS: style a web page",
    intro: "CSS stands for Cascading Style Sheets. It describes how selected HTML elements should look, including their color, size, spacing, and layout.",
    visual: ["Choose an element", "Set its style", "Browser displays it"],
    code: "h1 {\n  color: purple;\n  font-size: 32px;\n}",
    steps: [
      "h1 selects the page's heading elements.",
      "The curly braces hold the styles for those headings.",
      "color and font-size are properties; the text after each colon is its value."
    ],
    takeaway: "HTML gives a heading its meaning; CSS makes that heading look the way you choose."
  },
  javascript: {
    title: "JavaScript: add interaction",
    intro: "JavaScript is a programming language used on web pages and in other software. In a browser, it can respond to clicks, update content, and run program logic.",
    visual: ["Wait for a click", "Run instructions", "Show a response"],
    code: 'const button = document.querySelector("button");\nbutton.addEventListener("click", () => {\n  console.log("You clicked!");\n});',
    steps: [
      "The first line finds a button on the page.",
      "addEventListener waits for the button's click event.",
      "When it is clicked, the function runs and shows a message."
    ],
    takeaway: "JavaScript can make a page interactive. It is a different language from Java, despite the similar names."
  },
  java: {
    title: "Java: a different programming language",
    intro: "Java is a general-purpose programming language used in many kinds of applications. Java and JavaScript are separate languages; one is not a version of the other.",
    visual: ["Write Java source", "Compile the program", "Run the application"],
    code: 'class Main {\n  public static void main(String[] args) {\n    System.out.println("Hello!");\n  }\n}',
    steps: [
      "class Main gives this small program a class named Main.",
      "main is the starting point for this example.",
      "System.out.println prints Hello! when the program runs."
    ],
    takeaway: "Java uses its own tools and syntax. Learn it as its own language, not as JavaScript."
  },
  python: {
    title: "Python: write readable instructions",
    intro: "Python is a general-purpose programming language known for readable syntax. People use it for automation, data work, web services, and many other projects.",
    visual: ["Store a name", "Build a message", "Print the result"],
    code: 'name = "Mia"\nprint(f"Hello, {name}!")',
    steps: [
      "The first line stores the text Mia in a variable called name.",
      "print asks Python to display a value.",
      "The f-string inserts the value of name into the greeting."
    ],
    takeaway: "Python is another language with its own syntax. The same programming ideas—values, choices, loops, and functions—appear in many languages."
  }
};

const basicsReading = {
  coding: {
    paragraphs: [
      "A computer is extremely good at following instructions, but it does not automatically know what you mean. Coding is the work of describing a task clearly enough that a computer can carry it out. A person first decides what result they want, then breaks that goal into smaller steps.",
      "The line below uses JavaScript, one programming language. console.log is an instruction to display information. Parentheses hold the information being passed to that instruction, quotation marks mark text, and the semicolon ends the statement. A browser or JavaScript runtime reads the line and carries it out.",
      "Real software is usually many instructions working together. Engineers plan a useful result, write code, run it, observe what happens, and improve it. Errors are expected during this process; careful testing and revision are part of coding, not a sign that you do not belong."
    ],
    practice: "Change the words inside the quotation marks to a greeting you like. Predict what will appear before you run the line."
  },
  variables: {
    paragraphs: [
      "A program often needs to remember information: someone's name, a score, a price, or whether a button was clicked. A variable gives that information a label. Thinking of it as a box is useful: the variable name is the label and the value is what the box contains.",
      "In this JavaScript example, const creates a variable called name and assigns the text Mia to it. The equals sign means assignment here: put the value on the right into the name on the left. The quotation marks show that Mia is text. On the next line, name is used without quotation marks, so the program looks up the stored value.",
      "Use const when you do not plan to assign a different value to that variable. Use let when you expect its value to change. Names should describe what is stored, such as totalPrice or playerName. Clear names make code easier for you and other people to read."
    ],
    practice: "Change Mia to your name, then change the variable name from name to learnerName in both places. If you update one place but not the other, notice the message the computer gives you."
  },
  values: {
    paragraphs: [
      "Values are the pieces of information a program stores and uses. Three beginner-friendly kinds are strings (text), numbers, and Booleans (true or false). Their appearance matters: quotes make \"42\" text, while 42 without quotes is a number that can be used in arithmetic.",
      "A program can combine values in different ways. It can add two numbers, join text into a sentence, or check whether a Boolean condition is true. Using the wrong kind can lead to surprising results, so when a program behaves strangely, check both the value and what kind of value it is.",
      "Many languages have additional kinds of values, such as lists of items and empty or missing values. You do not need to memorize every type at once. Start by asking what information you have, what kind it is, and what you want the program to do with it."
    ],
    practice: "Read each value in the example and say whether it is text, a number, or a true/false value. Try changing 42 to \"42\" and describe the difference."
  },
  operators: {
    paragraphs: [
      "An operator tells a program how to work with one or more values. Arithmetic operators such as +, -, *, and / perform calculations. Comparison operators such as >, <, and === compare values and produce a true-or-false answer.",
      "The expression 3 + 1 is evaluated first. Its result, 4, is assigned to total. The next line looks up total and displays it. Learning to read code in this order—values, operation, result, then use—helps make longer expressions less intimidating.",
      "In JavaScript, a single equals sign assigns a value, while === checks whether two values are equal. That difference is important: an assignment changes what a variable stores, whereas a comparison answers a question. Parentheses can make a calculation's order clearer."
    ],
    practice: "Change the calculation to 3 + 2, then try 3 * 2. Before running each version, write down the result you expect."
  },
  conditions: {
    paragraphs: [
      "Programs often need to choose what to do. A condition is a question with a true-or-false answer, such as “is the score at least 10?” An if statement checks that condition and runs its block of instructions only when the answer is true.",
      "The code compares score with 10 using >=, which means “greater than or equal to.” Because score is 12, the comparison is true, so the message inside the curly braces is printed. If the score were 7, that block would be skipped. An else block can describe what to do when a condition is false.",
      "Conditions help a program respond to real information: whether a user is signed in, whether a form is complete, or whether a game player has enough points. A good condition makes the rule clear and checks a specific fact."
    ],
    practice: "Change score to 7, predict whether the message will show, and run it. Then add an else branch with a different message for scores below 10."
  },
  loops: {
    paragraphs: [
      "A loop repeats a set of instructions. Loops are useful when a task needs to happen for every item in a list or a known number of times. Without a loop, you would have to copy and paste the same instructions again and again.",
      "This for loop starts step at 1. Before each repetition, it checks whether step is less than or equal to 3. After the instructions run, step++ increases the value by one. The loop prints 1, then 2, then 3, and stops when the condition is no longer true.",
      "Always identify what makes a loop stop. If the value never changes in a way that ends the condition, a loop can continue forever. Small values are helpful while learning because you can trace each repetition by hand."
    ],
    practice: "Change the stopping number from 3 to 5. Write down the output in order. Then change the starting value to 0 and see how the sequence changes."
  },
  functions: {
    paragraphs: [
      "A function is a named group of instructions. It is like writing a recipe once and using it whenever you want that result. Defining the function describes its steps; it does not run them automatically. Calling the function is the instruction that makes those steps happen.",
      "In this example, sayHello is the function's name. The curly braces contain its instruction: show the text Hello! in the console. The final line, sayHello(), calls it. The parentheses are part of the call and can also hold information that the function should use.",
      "Functions help keep programs organized and reduce repeated code. Later, you can learn parameters, which let a function receive different information each time, and return values, which let it give a result back. For now, focus on recognizing where the function starts, what steps it contains, and where it is called."
    ],
    practice: "Change the message inside the function. Call sayHello() a second time and observe that the same steps run again."
  },
  debugging: {
    paragraphs: [
      "Debugging is the process of finding and fixing a problem in software. A bug might stop code from running, or it might allow the program to run but produce the wrong result. Both are normal situations developers handle every day.",
      "Begin with three questions: What did I expect? What actually happened? What is the smallest change I can test? Read any error message carefully; it often names the line or value that caused trouble. In the example, the variable is called score, but the second line uses scor. That spelling mismatch is a useful clue.",
      "Try to reproduce the issue reliably, then change one thing and run the code again. If the behavior improves, you have evidence about the cause. If it does not, undo that change and test a different idea. This careful loop—observe, form a guess, test, and learn—works for both beginner exercises and professional software."
    ],
    practice: "The example intentionally misspells a variable. Correct scor to score, run the program, and explain how the error message helped you."
  },
  web: {
    paragraphs: [
      "A website is made from several pieces that work together. HTML describes the content and its structure, CSS describes how that content looks, and JavaScript adds behavior such as responding to a button click.",
      "You can think of HTML as the structure of a room, CSS as its paint and layout, and JavaScript as things in the room that respond when someone uses them. This comparison is only a starting point: each technology can do more, but keeping their main jobs separate makes a first web project easier to understand.",
      "A browser reads the files and displays the page. A developer edits those files, saves them, checks the browser, and repeats. You can start with one heading in HTML, add a CSS color, and then use JavaScript to respond to a click. Build one layer at a time so you can tell what each part contributes."
    ],
    practice: "In the website workshop, change the heading first and run the preview. Then change a CSS color. Notice how editing each file affects a different part of the result."
  },
  html: {
    paragraphs: [
      "HTML stands for HyperText Markup Language. It is the standard way to describe the content and structure of a web page. HTML uses elements, commonly written with an opening tag, content, and a closing tag. A heading uses h1 tags, and a paragraph uses p tags.",
      "The browser reads these elements and builds a page structure from them. That structure helps people scan a page, lets assistive technology understand the content, and gives CSS and JavaScript meaningful elements to work with. Use headings in a sensible order and choose elements for what their content means, not just how they look.",
      "HTML is not a programming language in the same way JavaScript is: it marks up content rather than describing calculations or decisions. It is still an essential coding skill for the web. A simple page can start with a document declaration, a head for page information, and a body for the visible content."
    ],
    practice: "Add a second paragraph and a link to the HTML editor. Use a heading tag for the page title, then run the preview and notice the browser's default styling."
  },
  css: {
    paragraphs: [
      "CSS stands for Cascading Style Sheets. CSS rules select HTML elements and describe their appearance. In the example, h1 is the selector and the declarations inside the braces set a color and a font size.",
      "Each declaration has a property, a colon, a value, and usually a semicolon. Properties describe things like color, spacing, borders, and layout. Because styles are separate from HTML content, you can change the look of a page without rewriting its structure.",
      "CSS can also adapt layouts to different screen sizes. Beginners can start by changing one property at a time and refreshing the preview. If a style does not appear, check that the CSS file is linked correctly, that the selector matches the HTML, and that spelling and punctuation are correct."
    ],
    practice: "Change purple to another named color, then change 32px to a smaller or larger number. Run the preview and compare the two results."
  },
  javascript: {
    paragraphs: [
      "JavaScript is a programming language. In a web browser it can make a page respond to people: a click can reveal information, a form can be checked, or a message can be updated. JavaScript is also used outside browsers, but this course begins with simple page interactions.",
      "The example first asks the browser to find a button. It then tells that button to listen for a click. The arrow function inside the event listener holds the steps that should run after the click. When clicked, the example writes a message to the console.",
      "The JavaScript file must be connected to the HTML page for the browser to load it. The defer attribute tells the browser to wait until the HTML has been read before running the script. JavaScript and Java are separate languages with different ecosystems; their similar names do not mean one is a version of the other."
    ],
    practice: "Change the console message, then try changing the event from click only after you understand the example. In the greeting exercise, edit the name and run the JavaScript to see the output update."
  },
  java: {
    paragraphs: [
      "Java is a general-purpose programming language used to build many kinds of software. Java programs are commonly organized into classes, and a simple application begins running from a main method. The example prints one line of text using System.out.println.",
      "Java has more structure to learn than the one-line greeting suggests. Developers work with types, classes, methods, and development tools, and Java code is compiled before it runs. The exact setup depends on the computer and the project, so a first language lesson should focus on reading the example before installing a full toolchain.",
      "Java is not JavaScript. They have separate syntax rules, tools, and histories. When you choose a language, think about the kind of program you want to make and which learning materials or communities can support you. Programming fundamentals transfer between languages, but code itself usually does not transfer unchanged."
    ],
    practice: "Read the example from the outside inward: find the class, then the main method, then the print instruction. Write down which line displays the greeting."
  },
  python: {
    paragraphs: [
      "Python is a general-purpose programming language known for syntax that many beginners find readable. It is used in automation, data work, web services, scientific computing, and many other areas. The example gives a value a name, then asks Python to display a sentence.",
      "Python uses indentation to show which instructions belong together. In larger programs, consistent indentation matters because it helps define the structure of the code. A variable assignment such as name = \"Mia\" associates a name with a value, and print displays information.",
      "The f-string begins with the letter f and lets Python insert the value of name inside the sentence. This is a useful way to build messages from reusable data. Python has its own tools and conventions, but ideas such as variables, conditions, loops, and functions are shared with other languages."
    ],
    practice: "Replace Mia with your name and change the message. Predict what print will display, then try the same idea with a number stored in another variable."
  }
};

const lessonExercises = {
  coding: {
    question: "What is code?",
    answers: ["A set of instructions a computer can follow", "A computer's screen", "A file that only stores pictures"],
    correct: 0,
    codeParts: ['console.log(', '"Hello!"', ');'],
    hint: "The instruction starts with console.log and places the message inside parentheses."
  },
  variables: {
    question: "In const name = \"Mia\", what does name do?",
    answers: ["It labels the stored value", "It runs the whole program", "It changes the color of a page"],
    correct: 0,
    codeParts: ["const name = ", '"Mia"', ";"],
    hint: "Put the variable's label on the left and the value on the right."
  },
  values: {
    question: "Which one is a number value?",
    answers: ['"42"', "42", '"forty-two"'],
    correct: 1,
    codeParts: ["const score = ", "42", ";"],
    hint: "A number value does not need quotation marks."
  },
  operators: {
    question: "What does the + operator do with 3 and 1?",
    answers: ["Adds the two numbers", "Stores text in a box", "Repeats the line forever"],
    correct: 0,
    codeParts: ["const total = ", "3 + 1", ";"],
    hint: "Work out 3 + 1, then save that result as total."
  },
  conditions: {
    question: "When does an if block run?",
    answers: ["When its condition is true", "Every time the file is saved", "Only when a function is deleted"],
    correct: 0,
    codeParts: ["if (score >= 10) { ", 'console.log("You did it!"); ', "}"],
    hint: "The condition goes in parentheses. The instructions to run go inside braces."
  },
  loops: {
    question: "What is a loop useful for?",
    answers: ["Repeating a set of instructions", "Naming a web page", "Changing a file extension"],
    correct: 0,
    codeParts: ["for (let step = 1; ", "step <= 3", "; step++) { console.log(step); }"],
    hint: "A for loop has a starting value, a condition, and an update."
  },
  functions: {
    question: "What makes a function's instructions run?",
    answers: ["Calling the function by name", "Writing its name in a comment", "Opening a CSS file"],
    correct: 0,
    codeParts: ["function sayHello() { ", 'console.log("Hello!"); ', "}"],
    hint: "A function groups reusable steps inside curly braces."
  },
  debugging: {
    question: "You see an unexpected error. What is a good first step?",
    answers: ["Read the message and find the line it mentions", "Delete the whole project", "Change several things at once"],
    correct: 0,
    codeParts: ["const score = 3; ", "console.log(", "score);"],
    hint: "Use the correct variable spelling, then check the line again."
  },
  web: {
    question: "Which part mainly controls a web page's appearance?",
    answers: ["CSS", "HTML", "A file name"],
    correct: 0,
    codeParts: ["HTML: structure; ", "CSS: style; ", "JavaScript: interaction"],
    hint: "Think of the three jobs: structure, style, and interaction."
  },
  html: {
    question: "What do HTML tags describe?",
    answers: ["The structure and meaning of page content", "The computer's battery level", "A program's password"],
    correct: 0,
    codeParts: ["<h1>", "My first page", "</h1>"],
    hint: "Put the heading text between an opening and closing heading tag."
  },
  css: {
    question: "What does the h1 selector choose?",
    answers: ["Heading elements named h1", "Every image file on the computer", "Only JavaScript variables"],
    correct: 0,
    codeParts: ["h1 { ", "color: purple; ", "}"],
    hint: "A CSS rule starts with the element you want to style."
  },
  javascript: {
    question: "What does an event listener do?",
    answers: ["Waits for an event, such as a click", "Changes HTML into a picture", "Installs a new keyboard"],
    correct: 0,
    codeParts: ['button.addEventListener("click", ', "() => { console.log('Clicked!'); }", ");"],
    hint: "The listener names an event and the instructions to run when it happens."
  },
  java: {
    question: "Are Java and JavaScript the same language?",
    answers: ["No, they are different languages", "Yes, JavaScript is a newer Java version", "They are both file extensions"],
    correct: 0,
    codeParts: ["System.out.println(", '"Hello!"', ");"],
    hint: "Java uses System.out.println to print a line of text."
  },
  python: {
    question: "What does print(...) do in Python?",
    answers: ["Displays a value", "Creates an HTML heading", "Repeats code without a loop"],
    correct: 0,
    codeParts: ["print(", '"Hello!"', ")"],
    hint: "Put the text you want displayed inside print's parentheses."
  }
};

const basicsDialog = document.querySelector("#basics-dialog");
const dialogTitle = document.querySelector("#dialog-title");
const dialogIntro = document.querySelector("#dialog-intro");
const dialogReading = document.querySelector("#dialog-reading");
const dialogVisual = document.querySelector("#dialog-visual");
const dialogCode = document.querySelector("#dialog-code");
const dialogSteps = document.querySelector("#dialog-steps");
const dialogTakeaway = document.querySelector("#dialog-takeaway");
const dialogPractice = document.querySelector("#dialog-practice");
const dialogCoursePosition = document.querySelector("#dialog-course-position");
const dialogNextCourse = document.querySelector("#dialog-next-course");
const dialogClose = basicsDialog.querySelector(".dialog-close");
const lessonQuestion = document.querySelector("#lesson-question");
const lessonAnswers = document.querySelector("#lesson-answers");
const answerFeedback = document.querySelector("#answer-feedback");
const codeBank = document.querySelector("#code-bank");
const codeDropzone = document.querySelector("#code-dropzone");
const typedCode = document.querySelector("#typed-code");
const codeFeedback = document.querySelector("#code-feedback");
let activeExercise = null;
let answerCorrect = false;
let codeCorrect = false;
let placedCodeParts = [];
let lastBasicsTrigger;
let activeCourseModules = [];
let activeCourseIndex = -1;
let activeCourseTrack = null;

function renderCodeParts() {
  if (!activeExercise) return;
  codeBank.replaceChildren();
  codeDropzone.replaceChildren();
  const shuffledParts = activeExercise.codeParts.map((part, index) => ({ part, index }));
  if (shuffledParts.length > 1) shuffledParts.push(shuffledParts.shift());

  shuffledParts.forEach(({ part, index }) => {
    if (placedCodeParts.includes(index)) return;
    const piece = document.createElement("button");
    piece.type = "button";
    piece.className = "code-piece";
    piece.draggable = true;
    piece.dataset.partIndex = String(index);
    piece.textContent = part;
    piece.setAttribute("aria-label", `Add code block: ${part}`);
    piece.addEventListener("click", () => addCodePart(index));
    piece.addEventListener("dragstart", (event) => {
      event.dataTransfer.setData("text/plain", String(index));
      event.dataTransfer.effectAllowed = "move";
    });
    codeBank.append(piece);
  });

  placedCodeParts.forEach((index, answerIndex) => {
    const piece = document.createElement("button");
    piece.type = "button";
    piece.className = "code-piece in-answer";
    piece.textContent = activeExercise.codeParts[index];
    piece.setAttribute("aria-label", `Remove code block: ${activeExercise.codeParts[index]}`);
    piece.addEventListener("click", () => {
      placedCodeParts.splice(answerIndex, 1);
      renderCodeParts();
    });
    codeDropzone.append(piece);
  });
}

function addCodePart(index) {
  if (!activeExercise || placedCodeParts.includes(index)) return;
  placedCodeParts.push(index);
  renderCodeParts();
}

function updateCourseProgress() {
  const modules = [...document.querySelectorAll(".course-module")];
  const completed = modules.filter((module) => module.dataset.completed === "true").length;
  const percent = modules.length ? Math.round((completed / modules.length) * 100) : 0;
  document.querySelector("#course-progress-fill").style.width = `${percent}%`;
  document.querySelector("#course-progress-text").textContent = `${completed} of ${modules.length} lessons complete`;
  document.querySelector("#course-progress-percent").textContent = `${percent}%`;
  document.querySelector("#course-xp").textContent = `${completed * 10} XP`;

  modules.forEach((module, index) => {
    const isComplete = module.dataset.completed === "true";
    const isUnlocked = index === 0 || modules[index - 1].dataset.completed === "true";
    const lessonButton = module.querySelector(".role-learn");
    const status = module.querySelector(".course-module-status");
    lessonButton.disabled = !isUnlocked;
    lessonButton.textContent = isComplete ? "Review lesson ↗" : isUnlocked ? "Start lesson ↗" : "Complete the previous lesson first";
    status.textContent = isComplete ? "Complete" : isUnlocked ? "Ready" : "Locked";
    status.classList.toggle("is-complete", isComplete);
    module.classList.toggle("is-locked", !isUnlocked);
  });

  if (activeCourseTrack) {
    try {
      localStorage.setItem(
        `novacloud-course-progress-v2-${activeCourseTrack}`,
        JSON.stringify(modules.map((module) => module.dataset.completed === "true"))
      );
    } catch (error) {
      console.warn("Could not save course progress.", error);
    }
  }
}

function updateExerciseProgress() {
  if (activeCourseIndex < 0 || !activeCourseModules[activeCourseIndex]) return;
  const module = document.querySelectorAll(".course-module")[activeCourseIndex];
  if (!module) return;
  if (answerCorrect && codeCorrect) {
    module.dataset.completed = "true";
    updateCourseProgress();
  }

  const isComplete = module.dataset.completed === "true";
  const isLastLesson = activeCourseIndex === activeCourseModules.length - 1;
  dialogNextCourse.disabled = !isComplete || isLastLesson;
  dialogNextCourse.textContent = isLastLesson
    ? (isComplete ? "Course complete ✓" : "Finish both activities to complete")
    : (isComplete ? "Continue to next lesson →" : "Finish both activities to unlock next");
}

function renderLessonExercise(topicName) {
  activeExercise = lessonExercises[topicName] || null;
  answerCorrect = false;
  codeCorrect = false;
  placedCodeParts = [];
  typedCode.value = "";
  lessonAnswers.replaceChildren();
  lessonQuestion.textContent = "";
  answerFeedback.textContent = "";
  answerFeedback.className = "exercise-feedback";
  codeFeedback.textContent = "Your code is checked as text; this lesson will not run code you type.";
  codeFeedback.className = "exercise-feedback";

  if (!activeExercise) {
    lessonQuestion.textContent = "This lesson's practice activity is being prepared.";
    codeFeedback.textContent = "Try another lesson while this activity is being prepared.";
    codeBank.replaceChildren();
    codeDropzone.replaceChildren();
    return;
  }

  lessonQuestion.textContent = activeExercise.question;
  activeExercise.answers.forEach((answer, index) => {
    const option = document.createElement("button");
    option.type = "button";
    option.className = "lesson-answer";
    option.textContent = answer;
    option.setAttribute("aria-pressed", "false");
    option.addEventListener("click", () => {
      answerCorrect = index === activeExercise.correct;
      lessonAnswers.querySelectorAll(".lesson-answer").forEach((button, buttonIndex) => {
        button.setAttribute("aria-pressed", String(buttonIndex === index));
      });
      answerFeedback.textContent = answerCorrect
        ? "That's right! Now complete the code challenge too."
        : "Not quite. Think it through and choose another answer.";
      answerFeedback.classList.toggle("is-correct", answerCorrect);
      answerFeedback.classList.toggle("is-incorrect", !answerCorrect);
      updateExerciseProgress();
    });
    lessonAnswers.append(option);
  });
  codeFeedback.textContent = activeExercise.hint;
  renderCodeParts();
}

codeDropzone.addEventListener("dragover", (event) => {
  event.preventDefault();
  event.dataTransfer.dropEffect = "move";
});
codeDropzone.addEventListener("drop", (event) => {
  event.preventDefault();
  const index = Number(event.dataTransfer.getData("text/plain"));
  if (Number.isInteger(index) && activeExercise && index >= 0 && index < activeExercise.codeParts.length) addCodePart(index);
});
document.querySelector("#check-code-answer").addEventListener("click", () => {
  if (!activeExercise) return;
  const expected = activeExercise.codeParts.join("").replace(/\s+/g, " ").trim();
  const typed = typedCode.value.trim();
  const assembled = placedCodeParts.map((index) => activeExercise.codeParts[index]).join("").trim();
  const submitted = (typed || assembled).replace(/\s+/g, " ").trim();
  codeCorrect = submitted === expected;
  codeFeedback.textContent = codeCorrect
    ? "Correct! You built the code successfully."
    : `Not quite yet. ${activeExercise.hint}`;
  codeFeedback.className = `exercise-feedback ${codeCorrect ? "is-correct" : "is-incorrect"}`;
  updateExerciseProgress();
});
document.querySelector("#clear-code-answer").addEventListener("click", () => {
  placedCodeParts = [];
  typedCode.value = "";
  codeCorrect = false;
  codeFeedback.textContent = activeExercise ? activeExercise.hint : "Choose another lesson to try a code challenge.";
  codeFeedback.className = "exercise-feedback";
  renderCodeParts();
  updateExerciseProgress();
});

function openBasicsLesson(topicName, trigger, courseIndex) {
  const lesson = basicsLessons[topicName];
  if (!lesson) return;

  lastBasicsTrigger = trigger;
  activeCourseIndex = Number.isInteger(courseIndex) ? courseIndex : -1;
  renderLessonExercise(topicName);
  dialogTitle.textContent = lesson.title;
  dialogIntro.textContent = lesson.intro;
  dialogCode.textContent = lesson.code;
  dialogTakeaway.textContent = lesson.takeaway;
  dialogPractice.textContent = basicsReading[topicName].practice;
  dialogReading.replaceChildren();
  const readingHeading = document.createElement("h3");
  readingHeading.textContent = "Take your time with this idea";
  dialogReading.append(readingHeading);
  basicsReading[topicName].paragraphs.forEach((text) => {
    const paragraph = document.createElement("p");
    paragraph.textContent = text;
    dialogReading.append(paragraph);
  });
  dialogCoursePosition.textContent = activeCourseIndex >= 0
    ? `LESSON ${activeCourseIndex + 1} OF ${activeCourseModules.length}`
    : "Read at your own pace";
  dialogNextCourse.hidden = activeCourseIndex < 0;
  dialogNextCourse.disabled = true;
  if (activeCourseIndex >= 0) updateExerciseProgress();
  dialogVisual.replaceChildren();
  dialogVisual.setAttribute("aria-label", lesson.visual.join(", then "));
  lesson.visual.forEach((step, index) => {
    const node = document.createElement("span");
    node.className = "visual-step";
    node.textContent = step;
    dialogVisual.append(node);
    if (index < lesson.visual.length - 1) {
      const arrow = document.createElement("span");
      arrow.className = "visual-arrow";
      arrow.setAttribute("aria-hidden", "true");
      arrow.textContent = "→";
      dialogVisual.append(arrow);
    }
  });
  dialogSteps.replaceChildren();
  lesson.steps.forEach((step) => {
    const item = document.createElement("li");
    item.textContent = step;
    dialogSteps.append(item);
  });
  basicsDialog.showModal();
}

document.querySelectorAll(".basics-open").forEach((button) => {
  button.addEventListener("click", () => openBasicsLesson(button.dataset.topic, button));
});

document.querySelectorAll(".role-learn").forEach((button) => {
  button.addEventListener("click", () => openBasicsLesson(button.dataset.topic, button));
});

dialogClose.addEventListener("click", () => basicsDialog.close());
dialogNextCourse.addEventListener("click", () => {
  if (dialogNextCourse.disabled) return;
  const nextIndex = activeCourseIndex + 1;
  if (nextIndex < 0 || nextIndex >= activeCourseModules.length) return;
  const [topicName] = activeCourseModules[nextIndex];
  const nextButton = document.querySelectorAll(".course-module .role-learn")[nextIndex];
  openBasicsLesson(topicName, nextButton, nextIndex);
});
basicsDialog.addEventListener("click", (event) => {
  if (event.target === basicsDialog) basicsDialog.close();
});
basicsDialog.addEventListener("close", () => {
  if (lastBasicsTrigger && lastBasicsTrigger.isConnected) lastBasicsTrigger.focus();
});

const interestDialog = document.querySelector("#interest-dialog");
const quizWelcome = document.querySelector("#quiz-welcome");
const quizFlow = document.querySelector("#quiz-flow");
const quizResult = document.querySelector("#quiz-result");
const quizQuestion = document.querySelector("#quiz-question");
const quizOptions = document.querySelector("#quiz-options");
const quizCount = document.querySelector("#quiz-count");
const quizProgressFill = document.querySelector("#quiz-progress-fill");
const quizBack = document.querySelector("#quiz-back");
const quizNext = document.querySelector("#quiz-next");
const quizAnswers = [];
let quizQuestionIndex = 0;
let quizSelectedTrack = "frontend";
const quizQuestions = [
  {
    question: "What would you enjoy making?",
    answers: [
      { label: "A website people can explore", track: "frontend" },
      { label: "A whole app, from the page to the systems behind it", track: "fullstack" },
      { label: "A tool that finds patterns in information", track: "data" },
      { label: "A phone app or a small game", track: "apps" }
    ]
  },
  {
    question: "Which kind of problem sounds satisfying?",
    answers: [
      { label: "Making a page easy and enjoyable to use", track: "frontend" },
      { label: "Figuring out how information moves through a system", track: "backend" },
      { label: "Keeping online apps running smoothly", track: "cloud" },
      { label: "Finding patterns or checking that things work safely", track: "data" }
    ]
  },
  {
    question: "What would you rather spend time doing?",
    answers: [
      { label: "Changing a design and seeing it update", track: "frontend" },
      { label: "Solving logic puzzles and connecting all parts of an app", track: "fullstack" },
      { label: "Exploring numbers, charts, or AI ideas", track: "data" },
      { label: "Checking details and helping keep software safe", track: "security" }
    ]
  }
];
const quizTracks = {
  frontend: {
    title: "Front-end web development",
    description: "You may enjoy building the parts of websites people see and use. Try this path to learn page structure, visual style, and interaction.",
    roles: "Front-end developer, UI engineer, web designer/developer",
    interest: "frontend",
    modules: [
      ["coding", "How code gives instructions", "Learn what code is, how a browser follows instructions, and how to inspect a result."],
      ["variables", "Names and stored information", "Use a labeled value, then read the value back in a program."],
      ["values", "Text, numbers, and true or false", "Recognize the kinds of information a web page can use."],
      ["html", "HTML: build a page's structure", "Add headings and paragraphs with meaningful HTML tags."],
      ["css", "CSS: style the page", "Choose colors, sizes, and spacing for your HTML elements."],
      ["javascript", "JavaScript: add an interaction", "Respond to a button click and update a message."],
      ["debugging", "Test, notice, and fix", "Use a clear repeatable process to investigate unexpected results."]
    ]
  },
  backend: {
    title: "Back-end and software development",
    description: "You may enjoy the logic and systems behind an app. This path starts with programming building blocks, then moves toward functions and Python.",
    roles: "Back-end developer, software developer, cloud engineer",
    interest: "backend",
    modules: [
      ["coding", "What a program does", "Turn a small goal into a sequence of instructions."],
      ["variables", "Store and name values", "Save information and use it later by its name."],
      ["values", "Work with different information", "Tell text, numbers, and true/false values apart."],
      ["operators", "Calculate and compare", "Use symbols to calculate results and compare values."],
      ["conditions", "Make a decision", "Choose which instruction runs based on a true-or-false question."],
      ["loops", "Repeat work with a loop", "Repeat steps and understand the stopping condition."],
      ["functions", "Group steps into functions", "Name a reusable set of instructions and call it."],
      ["python", "Your first Python instructions", "Read a short Python example and print a personalized message."],
      ["debugging", "Investigate an error", "Use a message and a small test to find and fix a problem."]
    ]
  },
  fullstack: {
    title: "Full-stack web development",
    description: "You may enjoy connecting the parts people see with the systems behind them. This path moves from web structure and styling to interaction and server-side ideas.",
    roles: "Full-stack developer, front-end developer, back-end developer",
    interest: "fullstack",
    modules: [
      ["coding", "How software instructions work", "Break an idea into steps a computer can follow."],
      ["variables", "Store values with names", "Keep information such as a page title or a user's choice."],
      ["html", "Build the page structure", "Create headings and content that a browser can display."],
      ["css", "Style the page", "Change colors, spacing, and layout without changing the content."],
      ["javascript", "Add page interactions", "Use an event to respond when a person clicks a button."],
      ["functions", "Organize reusable steps", "Group logic under a name so it can be used again."],
      ["python", "Explore server-side programming", "Read a small program and see how a language can process information."],
      ["debugging", "Test the whole experience", "Check expected behavior and find a problem one step at a time."]
    ]
  },
  cloud: {
    title: "Cloud and DevOps",
    description: "You may enjoy making sure software is available and runs reliably. This path builds programming fundamentals alongside systems and automation concepts.",
    roles: "Cloud engineer, DevOps engineer, site reliability engineer",
    interest: "cloud",
    modules: [
      ["coding", "How programs follow instructions", "Learn how a computer carries out a small, clear task."],
      ["variables", "Work with named information", "Read values stored in a program."],
      ["conditions", "Make decisions in code", "Understand how conditions affect what a program does."],
      ["loops", "Repeat work safely", "See how loops automate repeated steps."],
      ["python", "Automate a small task", "Read a short Python example and change its input."],
      ["debugging", "Find why something went wrong", "Read clues and test one fix at a time."],
      ["web", "Understand the parts of an app", "See how web pages, browser code, and back-end services fit together."]
    ]
  },
  data: {
    title: "Data and AI",
    description: "You may enjoy looking for patterns and using information to answer questions. Begin with programming basics, then try Python and small data exercises.",
    roles: "Data analyst, data engineer, AI / machine-learning engineer",
    interest: "data",
    modules: [
      ["coding", "How code follows steps", "Read instructions and predict what a computer will do."],
      ["variables", "Give information a name", "Keep a value in a variable so you can reuse it."],
      ["values", "Understand data values", "Start identifying text, numbers, and true/false values."],
      ["operators", "Calculate with values", "Use operators to find totals and compare numbers."],
      ["loops", "Repeat a data task", "Understand how a loop can handle a series of items."],
      ["python", "Start with Python", "Store values, format a message, and display the result."],
      ["debugging", "Check your work", "Compare an expected result with the actual one and investigate differences."]
    ]
  },
  apps: {
    title: "Apps and interactive experiences",
    description: "You may enjoy creating things people can tap, play, or explore. Learn how information, decisions, and functions fit together before choosing a platform.",
    roles: "Mobile app developer, game developer, interactive media developer",
    interest: "apps",
    modules: [
      ["coding", "Turn an idea into instructions", "Describe the goal and write a few steps for a computer."],
      ["variables", "Keep track of information", "Store a player's name or score in a variable."],
      ["conditions", "Add rules and choices", "Make a program respond differently to different answers."],
      ["loops", "Repeat a game action", "Repeat steps and decide when the repetition should stop."],
      ["functions", "Reuse a game or app action", "Bundle instructions under a name and call them when needed."],
      ["javascript", "Make an interactive page", "Use a click event to respond to a person using the page."],
      ["debugging", "Test and improve", "Find what went wrong, change one thing, and try again."]
    ]
  },
  security: {
    title: "Security and software quality",
    description: "You may enjoy checking details, finding problems, and helping systems work safely. Start with programming fundamentals and careful testing habits.",
    roles: "Cybersecurity analyst, QA / test engineer, software tester",
    interest: "security",
    modules: [
      ["coding", "How software follows instructions", "Understand the basic relationship between a goal and a program."],
      ["variables", "Read information in a program", "Recognize the names and values code is working with."],
      ["conditions", "Understand decision paths", "See how different conditions lead to different program behavior."],
      ["debugging", "Investigate a bug carefully", "Gather clues, reproduce a problem, and verify a fix."],
      ["python", "Practice with Python", "Read and change a small, beginner-friendly program."],
      ["loops", "Check repeated behavior", "Understand repetition and where it should stop."],
      ["web", "See how web parts fit together", "Review the roles HTML, CSS, and JavaScript play in a page."]
    ]
  }
};
const careerSection = document.querySelector("#careers");
const careerCards = [...document.querySelectorAll(".career-card")];
const careerFilters = [...document.querySelectorAll(".career-filter")];
const careerStatus = document.querySelector("#career-status");
const careerCourseSection = document.querySelector("#course");
const careerTagsByInterest = {
  frontend: ["frontend", "fullstack"],
  backend: ["backend", "fullstack"],
  cloud: ["cloud", "devops"],
  data: ["data", "ai"],
  apps: ["apps"],
  security: ["security", "testing"],
  fullstack: ["fullstack", "frontend", "backend"],
  testing: ["testing"]
};
let lastInterestTrigger = null;

function applyCareerFilters(interests) {
  const selected = interests.filter((interest) => careerTagsByInterest[interest]);
  const visibleTags = new Set(selected.flatMap((interest) => careerTagsByInterest[interest]));
  let visibleCount = 0;

  careerCards.forEach((card) => {
    const matches = selected.length === 0 || card.dataset.tags.split(" ").some((tag) => visibleTags.has(tag));
    card.hidden = !matches;
    if (matches) visibleCount += 1;
  });

  careerFilters.forEach((filter) => {
    const key = filter.dataset.careerFilter;
    const active = key === "all" ? selected.length === 0 : selected.includes(key);
    filter.classList.toggle("is-active", active);
    filter.setAttribute("aria-pressed", String(active));
  });

  careerStatus.textContent = selected.length === 0
    ? `Showing all ${visibleCount} paths. Select an area to explore related roles.`
    : `Showing ${visibleCount} paths related to your interests. Choose a role to see a beginner lesson.`;
}

careerFilters.forEach((filter) => {
  filter.addEventListener("click", () => {
    const key = filter.dataset.careerFilter;
    applyCareerFilters(key === "all" ? [] : [key]);
  });
});

function renderQuizQuestion() {
  const question = quizQuestions[quizQuestionIndex];
  const selectedTrack = quizAnswers[quizQuestionIndex];
  quizCount.textContent = `QUESTION ${quizQuestionIndex + 1} OF ${quizQuestions.length}`;
  quizProgressFill.style.width = `${((quizQuestionIndex + 1) / quizQuestions.length) * 100}%`;
  quizQuestion.textContent = question.question;
  quizBack.hidden = quizQuestionIndex === 0;
  quizNext.disabled = !selectedTrack;
  quizNext.innerHTML = quizQuestionIndex === quizQuestions.length - 1
    ? 'Show my result <span>→</span>'
    : 'Next question <span>→</span>';
  quizOptions.replaceChildren();

  question.answers.forEach((answer) => {
    const option = document.createElement("button");
    option.type = "button";
    option.className = "quiz-answer";
    option.setAttribute("aria-pressed", String(selectedTrack === answer.track));
    option.textContent = answer.label;
    option.addEventListener("click", () => {
      quizAnswers[quizQuestionIndex] = answer.track;
      quizOptions.querySelectorAll(".quiz-answer").forEach((item) => {
        item.setAttribute("aria-pressed", String(item === option));
      });
      quizNext.disabled = false;
    });
    quizOptions.append(option);
  });
}

function showQuizResult() {
  const scores = {};
  quizAnswers.forEach((answer) => {
    if (answer) scores[answer] = (scores[answer] || 0) + 1;
  });
  quizSelectedTrack = Object.keys(scores).sort((left, right) => scores[right] - scores[left])[0] || "frontend";
  const track = quizTracks[quizSelectedTrack];
  document.querySelector("#quiz-result-title").textContent = track.title;
  document.querySelector("#quiz-result-description").textContent = track.description;
  document.querySelector("#quiz-result-roles").textContent = track.roles;
  quizFlow.hidden = true;
  quizResult.hidden = false;
}

document.querySelector("#quiz-start").addEventListener("click", () => {
  quizAnswers.length = 0;
  quizQuestionIndex = 0;
  quizWelcome.hidden = true;
  quizResult.hidden = true;
  quizFlow.hidden = false;
  renderQuizQuestion();
});

quizNext.addEventListener("click", () => {
  if (!quizAnswers[quizQuestionIndex]) return;
  if (quizQuestionIndex < quizQuestions.length - 1) {
    quizQuestionIndex += 1;
    renderQuizQuestion();
  } else {
    showQuizResult();
  }
});

quizBack.addEventListener("click", () => {
  if (quizQuestionIndex > 0) {
    quizQuestionIndex -= 1;
    renderQuizQuestion();
  }
});

document.querySelector("#quiz-retake").addEventListener("click", () => {
  quizAnswers.length = 0;
  quizQuestionIndex = 0;
  quizResult.hidden = true;
  quizWelcome.hidden = true;
  quizFlow.hidden = false;
  renderQuizQuestion();
});

function buildBeginnerCourse(trackKey, shouldNavigate) {
  const track = quizTracks[trackKey];
  if (!track) return;
  activeCourseTrack = trackKey;
  activeCourseModules = track.modules;
  let savedProgress = [];
  try {
    const storedProgress = JSON.parse(localStorage.getItem(`novacloud-course-progress-v2-${trackKey}`) || "[]");
    if (Array.isArray(storedProgress)) savedProgress = storedProgress;
  } catch (error) {
    console.warn("Could not restore course progress.", error);
  }
  try {
    localStorage.setItem("novacloud-course-track", trackKey);
  } catch (error) {
    console.warn("Could not save the selected course.", error);
  }
  document.querySelector("#course-title").textContent = `${track.title}: your beginner course`;
  document.querySelector("#course-description").textContent = `${track.description} Follow the lessons in order and complete both practice activities to unlock each next lesson.`;
  applyCareerFilters([track.interest]);

  const moduleList = document.querySelector("#course-modules");
  moduleList.replaceChildren();
  track.modules.forEach(([topic, title, description], index) => {
    const item = document.createElement("li");
    item.className = "course-module";
    item.dataset.completed = savedProgress[index] === true ? "true" : "false";
    const number = document.createElement("span");
    number.className = "course-module-number";
    number.textContent = `LESSON ${String(index + 1).padStart(2, "0")}`;
    const status = document.createElement("span");
    status.className = "course-module-status";
    const heading = document.createElement("h3");
    heading.textContent = title;
    const explanation = document.createElement("p");
    explanation.textContent = description;
    const actions = document.createElement("div");
    actions.className = "course-module-actions";
    const lessonButton = document.createElement("button");
    lessonButton.type = "button";
    lessonButton.className = "role-learn";
    lessonButton.dataset.topic = topic;
    lessonButton.addEventListener("click", () => openBasicsLesson(topic, lessonButton, index));
    const askButton = document.createElement("button");
    askButton.type = "button";
    askButton.className = "course-ask-nova";
    askButton.textContent = "Ask Nova";
    askButton.addEventListener("click", () => openNovaPanel(`I'm studying ${title}. Can you explain it in simple steps?`));
    actions.append(lessonButton, askButton);
    item.append(number, status, heading, explanation, actions);
    moduleList.append(item);
  });

  updateCourseProgress();
  careerCourseSection.hidden = false;
  if (shouldNavigate === false) return;
  interestDialog.close();
  careerCourseSection.scrollIntoView({ behavior: "smooth", block: "start" });
  careerCourseSection.focus({ preventScroll: true });
}

document.querySelector("#quiz-course-start").addEventListener("click", () => {
  buildBeginnerCourse(quizSelectedTrack);
});

function openInterestDialog(trigger, startQuiz) {
  lastInterestTrigger = trigger;
  quizWelcome.hidden = false;
  quizFlow.hidden = true;
  quizResult.hidden = true;
  interestDialog.showModal();
  if (startQuiz) document.querySelector("#quiz-start").click();
}

document.querySelector("#career-quiz-open").addEventListener("click", (event) => {
  openInterestDialog(event.currentTarget, false);
});
document.querySelector("#career-browse").addEventListener("click", () => {
  interestDialog.close();
  careerSection.scrollIntoView({ behavior: "smooth", block: "start" });
  careerSection.focus({ preventScroll: true });
});

try {
  const savedTrack = localStorage.getItem("novacloud-course-track");
  if (savedTrack && quizTracks[savedTrack]) buildBeginnerCourse(savedTrack, false);
} catch (error) {
  console.warn("Could not restore the saved learning path.", error);
}

interestDialog.querySelector(".interest-close").addEventListener("click", () => interestDialog.close());
interestDialog.addEventListener("close", () => {
  if (lastInterestTrigger && lastInterestTrigger.isConnected) lastInterestTrigger.focus();
});

window.setTimeout(() => {
  try {
    if (sessionStorage.getItem("novacloud-interest-intro-seen")) return;
    sessionStorage.setItem("novacloud-interest-intro-seen", "true");
  } catch (error) {
    console.warn("Could not remember the interest prompt for this session.", error);
  }
  openInterestDialog(null, false);
}, 250);

const htmlEditor = document.querySelector("#html-editor");
const cssEditor = document.querySelector("#css-editor");
const sitePreview = document.querySelector("#site-preview");

function runWebsitePreview() {
  const safeCss = cssEditor.value.replace(/<\/style/gi, "<\\/style");
  sitePreview.srcdoc = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><style>body{font-family:Arial,sans-serif;padding:20px;color:#20283a}button{cursor:pointer}</style><style>${safeCss}</style></head><body>${htmlEditor.value}</body></html>`;
}

document.querySelector("#run-site-preview").addEventListener("click", runWebsitePreview);
runWebsitePreview();

const helperForm = document.querySelector("#helper-form");
const helperQuestion = document.querySelector("#helper-question");
const helperMessages = document.querySelector("#helper-messages");
const novaLaunch = document.querySelector("#nova-launch");
const novaPanel = document.querySelector("#nova-panel");
const novaClose = document.querySelector("#nova-close");
const novaChatForm = document.querySelector("#nova-chat-form");
const novaChatInput = document.querySelector("#nova-chat-input");
const novaChatMessages = document.querySelector("#nova-chat-messages");
const helperTips = [
  {
    keywords: ["variable", "const", "let"],
    reply: "A variable is a name for a value. In `const name = \"Mia\";`, name is the label and \"Mia\" is the stored text. Read the Variables lesson, then try changing the value and running the greeting."
  },
  {
    keywords: ["html", "tag", "heading", "paragraph"],
    reply: "HTML describes the structure and content of a web page. Tags such as <h1> and <p> tell the browser what kind of content each piece is. Try adding a heading or paragraph in the website workshop, then run its preview."
  },
  {
    keywords: ["css", "color", "style", "layout"],
    reply: "CSS controls how HTML looks. A rule has a selector and declarations, for example `h1 { color: purple; }`. Check the CSS lesson, change one property in the website workshop, and run the preview again."
  },
  {
    keywords: ["javascript", "click", "button", "script", "interaction"],
    reply: "JavaScript can respond to events such as clicks. A listener waits for an event, then runs instructions. Start with the JavaScript lesson and the greeting practice, which updates when you press Run."
  },
  {
    keywords: ["python"],
    reply: "Python is a programming language with readable syntax. `name = \"Mia\"` stores text, and `print(name)` displays it. Open the Python lesson, change the name, and predict what will print."
  },
  {
    keywords: ["java"],
    reply: "Java and JavaScript are different programming languages. Java often uses classes and a main method; JavaScript is commonly used for web interactions. Open the separate Java or JavaScript lesson to compare examples."
  },
  {
    keywords: ["error", "bug", "debug", "fix", "broken", "problem"],
    reply: "Try a calm debugging routine: 1) read the full error, 2) find the line it mentions, 3) compare the actual result with what you expected, 4) change one thing, and 5) run it again. The Debugging lesson walks through a spelling mistake."
  },
  {
    keywords: ["career", "job", "work", "career path"],
    reply: "There are many tech paths, including front-end, back-end, data, cloud, mobile apps, testing, and security. Take the short interest quiz near the top of the page to get a suggested beginner course. It is a starting point, not a career guarantee."
  },
  {
    keywords: ["loop", "repeat"],
    reply: "A loop repeats steps while a condition says to continue. Always find the starting value, the stopping condition, and what changes after each repetition. Open the Loops lesson and trace its example one number at a time."
  },
  {
    keywords: ["function"],
    reply: "A function is a named group of instructions you can reuse. Defining it describes the steps; calling it runs them. Open the Functions lesson and follow the sayHello example from its definition to its call."
  }
];

function getHelperResponse(question) {
  const normalizedQuestion = question.toLowerCase();
  const matchingTip = helperTips.find((tip) => tip.keywords.some((keyword) => normalizedQuestion.includes(keyword)));
  return matchingTip
    ? matchingTip.reply
    : "I don't have a built-in tip for that exact question yet. Try naming the concept (like variable, HTML, CSS, JavaScript, Python, or debugging), then check its lesson and change one small example at a time.";
}

function addHelperMessage(container, text, className, label) {
  const message = document.createElement("div");
  message.className = `helper-message ${className}`;
  const speaker = document.createElement("b");
  speaker.textContent = label;
  const body = document.createElement("p");
  body.textContent = text;
  message.append(speaker, body);
  container.append(message);
  message.scrollIntoView({ block: "nearest" });
}

function openNovaPanel(question) {
  novaPanel.hidden = false;
  novaLaunch.setAttribute("aria-expanded", "true");
  if (question) novaChatInput.value = question;
  novaChatInput.focus();
}

function closeNovaPanel() {
  novaPanel.hidden = true;
  novaLaunch.setAttribute("aria-expanded", "false");
  novaLaunch.focus();
}

function handleHelperQuestion(question, container) {
  const trimmedQuestion = question.trim();
  if (!trimmedQuestion) return;
  addHelperMessage(container, trimmedQuestion, "helper-question-message", "You");
  addHelperMessage(container, getHelperResponse(trimmedQuestion), "helper-answer", "Nova");
}

helperForm.addEventListener("submit", (event) => {
  event.preventDefault();
  handleHelperQuestion(helperQuestion.value, helperMessages);
  helperQuestion.value = "";
  helperQuestion.focus();
});

novaLaunch.addEventListener("click", () => {
  if (novaPanel.hidden) openNovaPanel();
  else closeNovaPanel();
});

novaClose.addEventListener("click", closeNovaPanel);
novaChatForm.addEventListener("submit", (event) => {
  event.preventDefault();
  handleHelperQuestion(novaChatInput.value, novaChatMessages);
  novaChatInput.value = "";
  novaChatInput.focus();
});

document.querySelector("#dialog-ask-nova").addEventListener("click", () => {
  const topic = dialogTitle.textContent;
  basicsDialog.close();
  openNovaPanel(`I'm learning ${topic}. Can you explain it simply and suggest a first step?`);
});

document.querySelector("#quiz-ask-nova").addEventListener("click", () => {
  const question = quizQuestion.textContent;
  interestDialog.close();
  openNovaPanel(`I'm thinking about this question: "${question}". Can you help me understand the choices?`);
});
