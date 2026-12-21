(function () {
  const M = (q, a, s, e) => ({ q, o: numOpts(a, s), e: e || "Count from the data." });
  const SQ = (q, yes) => ({ q: `Is this a statistical question? «${q}»`, t: yes, e: yes ? "Answers vary — we collect data." : "It has one fixed answer." });
  const T = (item, kind) => ({ q: `«${item}» is…`, o: kind === "num" ? ["numerical data", "categorical data", "not data", "a statistical question"] : ["categorical data", "numerical data", "not data", "a statistical question"], e: kind === "num" ? "Numbers you can measure or count." : "Categories / labels." });
  registerLesson({
    id: "p6-me-6-1",
    lang: "en",
    title: "Data and Statistical Questions",
    intro: "«How old are you?» has one answer. «How old are the students in our class?» has many answers — that's a statistical question! Let's learn to ask good statistical questions and organize the data.",
    sections: [
      {
        icon: "❓", h: "Statistical questions",
        html: `<p>A <b>statistical question</b> expects <b>different answers (variability)</b>, so we collect data to answer it.</p>
        <ul>
          <li>✔ «How many hours do students in my class sleep each night?»</li>
          <li>✘ «How many hours did I sleep last night?» (one answer)</li>
        </ul>`
      },
      {
        icon: "🗂️", h: "Types of data",
        html: `<div class="table-wrap"><table>
          <tr><th>Numerical (quantitative)</th><th>Categorical (qualitative)</th></tr>
          <tr><td>numbers we count or measure: height, age, number of siblings, test scores</td><td>labels or groups: favourite colour, type of pet, month of birth</td></tr>
        </table></div>`
      },
      {
        icon: "📋", h: "Frequency tables",
        html: `<p>Data: favourite fruit of 12 students — apple, banana, apple, mango, apple, banana, mango, apple, orange, banana, apple, mango.</p>
        <div class="table-wrap"><table>
          <tr><th>Fruit</th><th>Tally</th><th>Frequency</th></tr>
          <tr><td>apple</td><td>||||</td><td>5</td></tr>
          <tr><td>banana</td><td>|||</td><td>3</td></tr>
          <tr><td>mango</td><td>|||</td><td>3</td></tr>
          <tr><td>orange</td><td>|</td><td>1</td></tr>
        </table></div>
        <p>The total of the frequencies = the number of data values (12).</p>`
      }
    ],
    terms: [
      { t: "statistical question", d: "a question that expects variability in the answers." },
      { t: "data", d: "information collected to answer a question." },
      { t: "numerical data", d: "numbers that can be counted or measured." },
      { t: "categorical data", d: "labels or categories." },
      { t: "frequency", d: "how many times a value appears." }
    ],
    levels: [
      { name: "Statistical?", questions: [SQ("How many hours do students in my class sleep each night?", true), SQ("How many hours did I sleep last night?", false), SQ("What is the height of the students in grade 6?", true), SQ("How tall is the school building?", false), SQ("What are the favourite sports of my friends?", true), SQ("What is the capital of Egypt?", false), SQ("How many books did each student read this month?", true), SQ("How many days are in a week?", false), SQ("How much do families in our street spend on food weekly?", true), SQ("What time does the school day start?", false)] },
      { name: "Concepts", questions: [
        { q: "A statistical question expects…", o: ["different answers (variability)", "one exact answer", "no answer", "a yes/no answer only"], e: "Definition." },
        { q: "To answer a statistical question we…", o: ["collect data", "guess", "ask one person only", "use a dictionary"], e: "Method." },
        { q: "Information collected to answer a question is called…", o: ["data", "a variable", "an equation", "a graph"], e: "Definition." },
        { q: "«Variability» means…", o: ["the data values are different", "all values are the same", "no data", "a mistake"], e: "Definition." },
        { q: "Which is NOT a statistical question?", o: ["How old is my brother?", "How old are the teachers in my school?", "What pets do my classmates have?", "How long do students take to get to school?"], e: "One answer." },
        { q: "Which is a statistical question?", o: ["How many siblings do students in my class have?", "How many siblings do I have?", "What is 5 + 3?", "Who is the principal?"], e: "Variability." },
        { q: "A survey is a way to…", o: ["collect data by asking people", "solve equations", "draw shapes", "add fractions"], e: "Method." },
        { q: "A statistical question can have many different answers.", t: true, e: "Definition." },
        { q: "«What is my shoe size?» is a statistical question.", t: false, e: "One answer." },
        { q: "Data can be numbers or categories.", t: true, e: "Types." }
      ]},
      { name: "Numerical or categorical?", questions: [T("Number of siblings", "num"), T("Favourite colour", "cat"), T("Height in cm", "num"), T("Type of pet", "cat"), T("Test score", "num"), T("Month of birth", "cat"), T("Time to get to school (minutes)", "num"), T("Favourite subject", "cat"), T("Mass of a backpack (kg)", "num"), T("Mode of transport (bus, car, walk)", "cat")] },
      { name: "Frequency table", questions: [
        M("Fruit data: frequency of apple…", 5, [4, 3]),
        M("Fruit data: frequency of banana…", 3, [2, 5]),
        M("Fruit data: frequency of orange…", 1, [0, 3]),
        M("Fruit data: total number of students…", 12, [11, 4]),
        { q: "Most popular fruit…", o: ["apple", "banana", "mango", "orange"], e: "5." },
        { q: "Least popular fruit…", o: ["orange", "apple", "banana", "mango"], e: "1." },
        M("How many more chose apple than mango?", 2, [3, 8]),
        M("How many chose banana or mango?", 6, [3, 5]),
        { q: "The tally |||| | represents…", o: ["6", "5", "4", "7"], e: "Bundle of 5 + 1." },
        { q: "The sum of frequencies equals the total number of data values.", t: true, e: "Rule." }
      ]},
      { name: "Count the data", questions: [
        M("Data: 3, 5, 3, 2, 3, 5. Frequency of 3…", 3, [2, 6]),
        M("Data: 3, 5, 3, 2, 3, 5. Number of values…", 6, [5, 3]),
        M("Data: 7, 7, 8, 9, 7, 8, 10. Frequency of 7…", 3, [2, 4]),
        M("Data: 1, 2, 2, 2, 4, 4. How many values are greater than 2?", 2, [3, 4]),
        M("Data: 10, 12, 10, 15, 12, 10. How many different values?", 3, [6, 4]),
        M("Scores: 6, 8, 9, 7, 10, 8. How many scored 8 or more?", 4, [3, 5]),
        M("Ages: 11, 12, 11, 12, 12, 13. How many are 12?", 3, [2, 4]),
        M("Pets: cat, dog, cat, fish, dog, cat, cat. Frequency of cat…", 4, [3, 2]),
        M("Siblings: 0, 1, 2, 1, 1, 3, 0. Students with no siblings…", 2, [1, 3]),
        M("Siblings: 0, 1, 2, 1, 1, 3, 0. Total number of siblings…", 8, [7, 6])
      ]},
      { name: "Collecting data", questions: [
        { q: "To find the favourite sport in your class, the best method…", o: ["a survey of your classmates", "ask one friend", "guess", "look outside"], e: "Survey." },
        { q: "To find the average height in your class, you…", o: ["measure each student", "measure yourself only", "ask the teacher's age", "count desks"], e: "Measurement." },
        { q: "To find how temperature changes during a week, you…", o: ["record the temperature each day", "ask friends their colour", "count books", "measure one day"], e: "Observation." },
        { q: "A good survey question should be…", o: ["clear and not lead to one answer", "confusing", "very long", "about you only"], e: "Tip." },
        { q: "«Don't you agree that football is the best sport?» is a…", o: ["biased (leading) question", "good fair question", "numerical question", "math equation"], e: "Leading." },
        { q: "A fair version is…", o: ["What is your favourite sport?", "Football is best, right?", "Do you hate basketball?", "Why is football the best?"], e: "Neutral." },
        { q: "Recording data with marks in groups of five is called…", o: ["tally marks", "frequency polygon", "histogram", "box plot"], e: "Tally." },
        { q: "After collecting data, we often organize it in a…", o: ["frequency table", "dictionary", "story", "equation"], e: "Organize." },
        { q: "A larger sample usually gives more reliable results.", t: true, e: "Sampling." },
        { q: "Asking only your best friend represents the whole school.", t: false, e: "Too small/biased." }
      ]},
      { name: "Read a table", questions: [
        M("Transport table: bus 12, car 8, walk 15, bike 5. Total students…", 40, [35, 15]),
        { q: "…most common way to school…", o: ["walk", "bus", "car", "bike"], e: "15." },
        M("…how many more walk than ride a bike?", 10, [20, 5]),
        M("…students who do NOT come by car…", 32, [8, 28]),
        M("…students using bus or car…", 20, [12, 8]),
        { q: "…fraction of students who walk…", o: ["3/8", "15/25", "1/4", "3/5"], e: "15/40." },
        M("Books read: 0 (2 students), 1 (5), 2 (6), 3 (4), 4 (3). Total students…", 20, [15, 5]),
        M("…students who read at least 2 books…", 13, [6, 7]),
        M("…total books read…", 41, [20, 10]),
        { q: "…most common number of books…", o: ["2", "1", "3", "4"], e: "Frequency 6." }
      ]},
      { name: "True or false", questions: [
        { q: "«How many pets do students in my class have?» is statistical.", t: true, e: "Variability." },
        { q: "«What is my age?» is statistical.", t: false, e: "One answer." },
        { q: "Eye colour is numerical data.", t: false, e: "Categorical." },
        { q: "Number of goals scored is numerical data.", t: true, e: "Counted." },
        { q: "Frequency means how many times a value appears.", t: true, e: "Definition." },
        { q: "Tally marks are grouped in fives.", t: true, e: "Convention." },
        { q: "Phone numbers are numerical data we can average meaningfully.", t: false, e: "They are labels." },
        { q: "Data is always numbers.", t: false, e: "Can be categories." },
        { q: "A survey collects data by asking questions.", t: true, e: "Definition." },
        { q: "Statistical questions help us understand groups of people or things.", t: true, e: "Purpose." }
      ]},
      { name: "Improve the question", questions: [
        { q: "Change «How tall am I?» into a statistical question:", o: ["How tall are the students in my class?", "How tall was I last year?", "Am I tall?", "What is tall?"], e: "Group." },
        { q: "Change «How many books did I read?»:", o: ["How many books did each student in my class read?", "Did I read a book?", "What is a book?", "Where are the books?"], e: "Group." },
        { q: "Change «What is my favourite food?»:", o: ["What are the favourite foods of students in grade 6?", "Do I like food?", "What food is in the fridge?", "Is pizza food?"], e: "Group." },
        { q: "Change «How long is my walk to school?»:", o: ["How long are the walks to school for my classmates?", "Is my walk long?", "Where is school?", "Why do I walk?"], e: "Group." },
        { q: "Change «How much did my bike cost?»:", o: ["How much do bikes cost in local shops?", "Is my bike red?", "Did I buy a bike?", "Where is my bike?"], e: "Group." },
        { q: "Which word often makes a question statistical?", o: ["students / people / each", "I / my / me", "what is the capital", "how many days in a week"], e: "Groups." },
        { q: "«How many students are in my class?» is…", o: ["not statistical (one answer)", "statistical", "categorical data", "a frequency table"], e: "One count." },
        { q: "«How many students are in each class of my school?» is…", o: ["statistical", "not statistical", "an equation", "a histogram"], e: "Varies by class." },
        { q: "«What is the weather in Cairo today?» is…", o: ["not statistical", "statistical", "a box plot", "categorical frequency"], e: "One answer today." },
        { q: "«What was the daily high temperature in Cairo last month?» is…", o: ["statistical", "not statistical", "a single value", "a coordinate"], e: "Many values." }
      ]},
      { name: "Challenge", questions: [
        M("Data: 2, 4, 4, 5, 5, 5, 6. Value with the highest frequency…", 5, [4, 3]),
        M("In a table the frequencies are 4, 7, 2 and x; total 20. x = ?", 7, [13, 6]),
        M("30 students: 1/3 like football. How many?", 10, [3, 20]),
        M("A survey of 50 people: 40% prefer tea. How many?", 20, [40, 10]),
        { q: "Odd one out (categorical): colour, pet type, height, city", o: ["height", "colour", "pet type", "city"], e: "Numerical." },
        { q: "Odd one out (numerical): age, mass, score, favourite song", o: ["favourite song", "age", "mass", "score"], e: "Categorical." },
        { q: "Which data would be best shown in a frequency table?", o: ["favourite fruits of 30 students", "one student's height", "today's date", "the school name"], e: "Many values." },
        { q: "Which question produces numerical data?", o: ["How many minutes do you read daily?", "What is your favourite colour?", "Which city were you born in?", "What pet do you have?"], e: "Numbers." },
        { q: "Which question produces categorical data?", o: ["What is your favourite subject?", "How tall are you?", "How many siblings do you have?", "How old are you?"], e: "Labels." },
        { q: "Best summary of the lesson…", o: ["Statistical questions expect variability; we collect numerical or categorical data and organize it in frequency tables", "Statistical questions have one answer", "Data is always categorical", "Tally marks are in groups of 3"], e: "Summary." }
      ]}
    ]
  });
})();
