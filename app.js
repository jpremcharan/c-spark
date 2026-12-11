const baseModules = [
  {title:'What is programming?',short:'Give the computer clear, tiny steps.',mins:5,icon:'✳',lead:'C ante computer-tho maatlaade oka language!',explain:'Computer-ku mana thoughts direct-ga artham kaavu. Manam clear instructions code lo raasthe, computer avi step-by-step follow avtundi. Idi recipe laanti idea: first water, next rice, then cook!',code:['1. Read the steps','2. Follow each step','3. Show the result'],quiz:['A program is…',['A set of instructions','A computer screen','A keyboard'],0,'Correct! A program is a set of instructions for a computer.']},
  {title:'Meet the C language',short:'Discover where C is used and why.',mins:5,icon:'C',lead:'C is a popular language; chala tools C tho build chesaru!',explain:'C tho computer programs, small devices, and system tools build cheyyachu. C code lo manam rules follow ayi instructions raastam. Ippudu basics nunchi slow-ga nerchukundam.',code:['C code','↓','Compiler','↓','Running program'],quiz:['C is a…',['Programming language','Web browser','Computer part'],0,'Yes! C is a programming language used to write instructions for computers.']},
  {title:'Compiler and run cycle',short:'Translate code, fix errors, run it.',mins:6,icon:'⌘',lead:'Compiler mana code ki friendly translator laanti di!',explain:'Manam C lo raasina code ni computer direct-ga chadavaledu. Compiler code ni translate chesi executable program chestundi. Typo unte error chupistundi; fix chesi malli run cheyyali.',code:['hello.c → compiler','compiler checks code','program runs!'],quiz:['What does a compiler do?',['Translates C code','Types for us','Turns off the computer'],0,'Right! A compiler translates C code so the computer can run it.']},
  {title:'Your first C program',short:'Understand include, main, and return.',mins:7,icon:'01',lead:'Come, mana first C program ni line by line chuddam!',explain:'#include <stdio.h> gives print tools. main() is the starting room. printf shows Hello. return 0 means program finished okay. Braces { } show which lines belong inside main.',code:['#include <stdio.h>','int main() {','  printf("Hello!");','  return 0;','}'],quiz:['Where does a C program usually start?',['main()','printf()','stdio.h'],0,'Correct! The computer begins running a C program inside main().']},
  {title:'Comments and statements',short:'Add notes and finish each instruction.',mins:5,icon:'//',lead:'Code ki notes add cheddam, so future-you ki easy!',explain:'A comment is a note for people; computer ignores it. // starts a one-line comment. Most C instructions end with semicolon ; — sentence full stop laaga.',code:['// Say hello','printf("Hi!");'],quiz:['Which starts a one-line comment?',['//',';;','##'],0,'Yes! Two slashes start a one-line comment in C.']},
  {title:'Keywords and names',short:'Learn C words and choose clear names.',mins:5,icon:'Aa',lead:'Konni words C reserve chesukuntundi; avi keywords!',explain:'int, if, return are keywords with a special job. Our variable names are identifiers: score, age, total. Names lo spaces pettakudadhu; clear names choose cheyyali.',code:['int score = 10;','// int = keyword','// score = our name'],quiz:['Which is a C keyword?',['int','score','myScore'],0,'Correct! int has a special meaning in C, so it is a keyword.']},
  {title:'Variables',short:'Keep a value in a named place.',mins:6,icon:'▣',lead:'Variable ante peru unna small box!',explain:'int score = 10; creates a box named score and stores 10. int says whole number. = puts the first value inside. Later score value can change.',code:['int score = 10;','score = 12;','// score now holds 12'],quiz:['In int score = 10;, what is the variable name?',['score','int','10'],0,'Right! score is the name; 10 is the value.']},
  {title:'C data types',short:'Choose whole numbers, decimals, or letters.',mins:7,icon:'123',lead:'Value type batti box size and meaning choose chestam!',explain:'int keeps whole numbers like 7. float keeps decimals like 2.5. char keeps one letter like A in single quotes. Correct type choose chesthe data clear-ga untundi.',code:['int age = 12;','float height = 1.5;','char grade = \'A\';'],quiz:['Which type can store a decimal like 2.5?',['float','int','char'],0,'Correct! float stores decimal numbers.']},
  {title:'Constants',short:'Keep a value fixed with const.',mins:5,icon:'◆',lead:'Konni values change avvakudadhu; const tho lock cheddam!',explain:'const ante value ni fixed-ga keep cheyyadam. const int DAYS = 7; ani raasthe DAYS ni later change cheyyakudadhu. Fixed information ki useful.',code:['const int DAYS = 7;','// DAYS stays 7'],quiz:['What does const tell C?',['Keep this value fixed','Repeat this value','Print this value'],0,'Yes! const marks a value as fixed after it is set.']},
  {title:'Show words with printf',short:'Print a friendly message on screen.',mins:6,icon:'▤',lead:'printf screen meeda mana message ni chupistundi!',explain:'Words ni double quotes " " lo pettali. printf("Hello!"); ani raasthe Hello! vastundi. Line end lo semicolon marchipokandi.',code:['printf("Hello!");','// Output: Hello!'],quiz:['What does printf do?',['Shows output','Reads keyboard input','Repeats code'],0,'Correct! printf displays text or values as output.']},
  {title:'Format numbers',short:'Use %d, %f, and %c placeholders.',mins:6,icon:'%d',lead:'Number ni message lo kalapadaniki format placeholders use chestam!',explain:'printf lo %d integer kosam, %f decimal kosam, %c one character kosam. Comma tarvata value ivvali. Placeholder and value order match avvali.',code:['int age = 12;','printf("Age: %d", age);','// Output: Age: 12'],quiz:['Which placeholder is for an int?',['%d','%f','%c'],0,'Correct! %d is the common printf placeholder for an int.']},
  {title:'Read input with scanf',short:'Ask the learner for a number.',mins:7,icon:'⌨',lead:'scanf keyboard nunchi answer receive chestundi!',explain:'scanf input chadivutundi. %d ante number. &age ante age variable unna place address. scanf("%d", &age); ani raasi enter press chesina number store chestam.',code:['int age;','scanf("%d", &age);','// Type 12 → age gets 12'],quiz:['Why do we write &age in scanf?',['To give its storage address','To print age','To make age a word'],0,'Right! scanf needs the variable’s address so it can store the input there.']},
  {title:'Math operators',short:'Add, subtract, multiply, and divide.',mins:6,icon:'＋',lead:'C tho simple maths kuda cheyyachu!',explain:'+ add, - subtract, * multiply, / divide. int numbers tho 7 / 2 result 3, because remainder drop avtundi. % remainder istundi: 7 % 2 is 1.',code:['int total = 3 + 2;','int left = 7 % 2;','// total=5, left=1'],quiz:['What is 7 % 2?',['1','3','0'],0,'Yes! % gives the remainder. 7 divided by 2 leaves 1.']},
  {title:'Compare values',short:'Ask whether values are equal or bigger.',mins:6,icon:'≟',lead:'Comparison answer true or false laga untundi!',explain:'== checks equal. != checks not equal. > bigger, < smaller, >= at least, <= at most. One = value set chestundi; two == compare chestayi.',code:['int score = 80;','score >= 50  // true','score == 100 // false'],quiz:['Which operator checks equality?',['==','=','=>'],0,'Correct! == compares two values; = assigns a value.']},
  {title:'Logic: AND, OR, NOT',short:'Join two true-or-false checks.',mins:6,icon:'&&',lead:'Two questions ni kalipi one decision teesukundam!',explain:'&& means both conditions true undali. || means at least one true chaalu. ! flips true to false or false to true. AND/OR rules la easy-ga remember cheyyi.',code:['age >= 10 && age <= 15','// both checks must pass'],quiz:['What does && mean?',['Both conditions are true','Either one is true','Flip the answer'],0,'Correct! && is AND, so both conditions must be true.']},
  {title:'Convert a value',short:'Change a number from one type to another.',mins:5,icon:'↗',lead:'Type conversion ante value ki new type ivvadam!',explain:'int and float kalipithe C sometimes converts automatically. (float)5 ani cast chesthe 5 decimal type laga use avtundi. Conversion valla calculation result marachu.',code:['int a = 5, b = 2;','float exact = (float)a / b;','// exact is 2.5'],quiz:['What does (float)5 do?',['Treats 5 as a float','Rounds 5 down','Makes 5 a letter'],0,'Right! (float)5 converts the value to float for that expression.']},
  {title:'Make a choice with if',short:'Run code only when a check is true.',mins:6,icon:'⑂',lead:'if question adugutundi: condition true aa?',explain:'if (score >= 50) checks the condition. True aithe braces lopala code run avtundi. False aithe aa lines skip avutayi. Curly braces block ni mark chestayi.',code:['if (score >= 50) {','  printf("Pass!");','}'],quiz:['When does an if block run?',['When its check is true','Every time','Only when code is printed'],0,'Correct! The if block runs when its condition is true.']},
  {title:'if and else',short:'Choose between two paths.',mins:6,icon:'↔',lead:'if true path; else vere path. Simple choice!',explain:'if condition true aithe first block. Leka pothe else block. Like rain padithe umbrella teeskovadam, leka pothe cap. One path runs.',code:['if (rain == 1) {','  printf("Umbrella");','} else {','  printf("Sunny day");','}'],quiz:['When does else run?',['When if is false','When if is true','Always first'],0,'Right! else is the alternative path when the if condition is false.']},
  {title:'More choices: else if',short:'Check several choices in order.',mins:6,icon:'⋯',lead:'Multiple ranges unte else-if chain help chestundi!',explain:'C conditions ni top nunchi order lo check chestundi. First true block run ayyaka migata options skip avtayi. Last else is fallback.',code:['if (mark >= 90) A','else if (mark >= 75) B','else C'],quiz:['Which choice is checked first?',['The first if','The final else','All at once'],0,'Correct! C checks the first if condition first, then moves downward.']},
  {title:'Choose with switch',short:'Pick a case from a fixed set.',mins:6,icon:'☷',lead:'Menu options lo one value select cheyyadaniki switch!',explain:'switch value ni cases tho compare chestundi. Matching case daggara code runs. break next case ki fall avvakunda stop chestundi. default ante no match ayithe fallback.',code:['switch(day) {',' case 1: printf("Mon"); break;',' default: printf("Other");','}'],quiz:['What does break do in a switch?',['Stops this case from falling through','Starts a loop','Reads input'],0,'Exactly! break exits the switch case so the next case does not also run.']},
  {title:'Repeat with while',short:'Keep going while a check is true.',mins:6,icon:'↻',lead:'while condition true unna varaku repeat chestundi!',explain:'while first condition check chestundi. True aithe body run, malli check. Condition eppudu false avvali; lekapothe loop never stop ayye chance undi.',code:['int i = 1;','while (i <= 3) {','  printf("%d", i);','  i++;','}'],quiz:['When does while stop?',['When its condition becomes false','After one run always','When it prints a number'],0,'Correct! while repeats until its condition becomes false.']},
  {title:'Repeat at least once: do-while',short:'Run once, then check the condition.',mins:5,icon:'⟳',lead:'do-while lo first do, tarvata check!',explain:'do block first run avtundi. Tarvata while condition check. Kabatti condition first nunchi false aina body one time run avtundi. Last lo semicolon important.',code:['int i = 1;','do { printf("Hi"); i++;','} while (i <= 2);'],quiz:['How many times does do-while run at minimum?',['Once','Zero times','Ten times'],0,'Yes! do-while runs its body once before it checks the condition.']},
  {title:'Count with for',short:'Set up a counter and repeat neatly.',mins:7,icon:'for',lead:'Known number of repeats ki for loop neat-ga untundi!',explain:'for lo three parts: start i=1; check i<=3; update i++. Each round body run ayyi i increases. i<=3 false ayyaka stop.',code:['for (int i=1; i<=3; i++) {','  printf("Hi ");','}','// Hi Hi Hi'],quiz:['What does i++ do?',['Adds 1 to i','Subtracts 1','Ends the program'],0,'Correct! i++ increases i by one each round.']},
  {title:'break and continue',short:'Stop a loop or skip one round.',mins:5,icon:'⤴',lead:'Loop ni control cheyyadaniki two handy buttons!',explain:'break loop ni immediately stop chestundi. continue current round remaining lines skip chesi next round ki velthundi. Need unnappude use cheyyali, so code readable-ga untundi.',code:['if (i == 3) continue;','if (i == 8) break;'],quiz:['What does break do inside a loop?',['Ends the loop','Skips one line only','Restarts the computer'],0,'Right! break exits the loop immediately.']},
  {title:'Loops inside loops',short:'Make rows, columns, and patterns.',mins:6,icon:'▦',lead:'One loop lopala inko loop pedithe pattern draw cheyyachu!',explain:'Outer loop rows count chestundi. Inner loop each row lo stars print chestundi. Inner loop every outer round ki malli start avtundi.',code:['for (int row=0; row<2; row++) {','  for (int col=0; col<3; col++)','    printf("*");','  printf("\\n");','}'],quiz:['In a nested loop, when does the inner loop run?',['During each outer-loop round','Only after the program','Before the outer loop starts'],0,'Correct! The inner loop completes for every round of the outer loop.']},
  {title:'Functions',short:'Give a useful group of steps a name.',mins:6,icon:'ƒ',lead:'Function ante reusable steps ki oka name!',explain:'Function lo code once raasi, name use chesi call cheyyachu. It keeps big programs in small, tidy pieces. printf is also a function.',code:['void sayHi() {','  printf("Hi!");','}','// call: sayHi();'],quiz:['Why use a function?',['Reuse a named group of steps','Make code disappear','Change C into English'],0,'Yes! Functions let you reuse a named group of instructions.']},
  {title:'Inputs and return values',short:'Send information into a function and back.',mins:7,icon:'↩',lead:'Function ki input pampinchi, answer return teesukundam!',explain:'Parameters are function inputs. Return type says what answer comes back. int add(int a,int b) receives two numbers and returns their sum.',code:['int add(int a, int b) {','  return a + b;','}','int total = add(2, 3);'],quiz:['What does return send back?',['A function result','A keyboard key','A loop count'],0,'Correct! return sends a result from the function to the caller.']},
  {title:'Variable scope',short:'See where a variable can be used.',mins:5,icon:'◎',lead:'Variable ekkada create chesamo, akkade dani reach untundi!',explain:'Function lopala create chesina local variable usually aa function lopale use cheyyali. Braces { } scope ni mark chestayi. Names local-ga pedithe confusion thaggutundi.',code:['void play() {','  int score = 0;','  // score is here','}'],quiz:['A local variable is usually usable…',['Inside its block/function','Everywhere in every file','Only in comments'],0,'Right! A local variable belongs to the block or function where it is declared.']},
  {title:'Arrays',short:'Keep a row of same-type values.',mins:7,icon:'▤',lead:'Many similar values? Array ante row of boxes!',explain:'int marks[3] creates three int places. Index starts at zero: marks[0] is first, marks[2] is third. Array size cross cheyyakandi.',code:['int marks[3] = {80, 90, 75};','// marks[0] is 80','// marks[2] is 75'],quiz:['What is the first array index in C?',['0','1','-1'],0,'Correct! C arrays begin at index 0.']},
  {title:'Loop through an array',short:'Visit each array item with a loop.',mins:6,icon:'⤵',lead:'Array items one by one visit cheyyadaniki loop use cheddam!',explain:'Start i at zero. i<size varaku each marks[i] ni visit cheyyi. i++ next position ki teesukeltundi. This helps add or print every value.',code:['for (int i=0; i<3; i++) {','  printf("%d", marks[i]);','}'],quiz:['Why does the loop use i < 3 for 3 items?',['Valid indexes are 0, 1, 2','Index 3 is first','It means print 3 times only'],0,'Right! A three-item array has indexes 0, 1, and 2.']},
  {title:'Two-dimensional arrays',short:'Arrange values in rows and columns.',mins:6,icon:'▦',lead:'2D array ante table la rows and columns!',explain:'int grid[2][3] means two rows and three columns. grid[0][1] asks first row, second column. Nested loops can visit all cells.',code:['int grid[2][2] = {{1,2},{3,4}};','// grid[1][0] is 3'],quiz:['In grid[1][0], which row is selected?',['Second row','First row','Third row'],0,'Correct! Index 1 means the second row because counting begins at zero.']},
  {title:'Text with strings',short:'Store and print a word of characters.',mins:7,icon:'abc',lead:'C lo string ante characters row, ending with special zero!',explain:'char name[] = "Mia" stores M, i, a and a hidden end marker \0. Double quotes mean string. Use %s in printf to display it.',code:['char name[] = "Mia";','printf("Hi %s", name);','// Hi Mia'],quiz:['Which placeholder prints a string?',['%s','%d','%c'],0,'Yes! %s is used to print a string.']},
  {title:'Pointers: an address',short:'A pointer remembers where a value lives.',mins:7,icon:'⌖',lead:'Pointer value ni kaadu; value unna place address ni store chestundi!',explain:'int *ptr means ptr can store address of an int. &score asks for score address. *ptr follows that address and reads the value. Address is like a house location.',code:['int score = 10;','int *ptr = &score;','printf("%d", *ptr); // 10'],quiz:['What does &score give us?',['The address of score','The value 10 only','A new string'],0,'Correct! &score gives the memory address where score is stored.']},
  {title:'Use pointers safely',short:'Read or update a value through its address.',mins:6,icon:'↗',lead:'Pointer daggara address unte, * tho aa value ni reach avvachu!',explain:'*ptr is called dereferencing: follow the address to the value. *ptr = 20; updates the original score. Pointer use mundu valid address assign cheyyali.',code:['int score = 10;','int *ptr = &score;','*ptr = 20;','// score is now 20'],quiz:['What does *ptr = 20 do here?',['Changes score to 20','Changes the address to text','Creates an array'],0,'Right! ptr points to score, so changing *ptr changes score.']},
  {title:'Enums and typedef',short:'Give choices and types friendly names.',mins:5,icon:'≡',lead:'Code names clear-ga unte chadavadam easy!',explain:'enum creates named choices like RED and BLUE. typedef gives a shorter nickname to a type. These names help people understand what values mean.',code:['enum Day {MON, TUE};','typedef unsigned int uint;','enum Day today = MON;'],quiz:['What can enum do?',['Name a set of choices','Print a sentence','Repeat a loop'],0,'Correct! enum gives names to a set of related choices.']},
  {title:'Recursion',short:'Let a function call itself with a stop rule.',mins:7,icon:'↻',lead:'Function itself-ni call cheskovacha? Yes, but stop rule must undali!',explain:'Recursion lo function malli ade function ni call chestundi. Base case is stop sign. Base case lekapothe function endless-ga call avvachu. Countdown ni 3, 2, 1 ani think cheyyi.',code:['void count(int n) {','  if (n == 0) return;','  printf("%d", n);','  count(n - 1);','}'],quiz:['Why does recursion need a base case?',['To know when to stop','To print a variable','To start a new file'],0,'Correct! The base case stops the function from calling itself forever.']},
  {title:'Preprocessor and macros',short:'Use #include and simple named constants.',mins:6,icon:'#',lead:'# lines compiler ki code mundu instructions laanti vi!',explain:'#include adds a header file with ready tools. #define gives a value a readable name. Example lo MAX_SCORE use chesthe, 100 ani gurthu pettukovalsina avasaram ledu.',code:['#include <stdio.h>','#define MAX_SCORE 100','printf("%d", MAX_SCORE);'],quiz:['What does #define do?',['Gives a name to a value','Runs a loop','Reads a file'],0,'Right! #define creates a named macro such as MAX_SCORE.']},
  {title:'Dynamic memory basics',short:'Ask for memory and return it when done.',mins:7,icon:'▣',lead:'Program run avutunnappudu memory kavala? malloc adugutundi!',explain:'malloc asks for a little memory while the program is running. Check that it worked, use the space, then free it when done. Freeing is like returning a borrowed box.',code:['int *number = malloc(sizeof(int));','if (number != NULL) {','  *number = 7;','  free(number);','}'],quiz:['Why do we call free()?',['To give unused memory back','To print the value','To make a loop'],0,'Correct! free returns memory that the program no longer needs.']},
  {title:'Function prototypes',short:'Tell C about a function before using it.',mins:6,icon:'ƒ',lead:'Function start avvakamundu, dani shape C ki cheppali!',explain:'A prototype names the function, its inputs, and its return type. Put it before main so C knows what to expect when the function is called.',code:['int add(int left, int right);','int main(void) {','  int total = add(2, 3);','  return 0;','}'],quiz:['What does a function prototype tell C?',['The function name and input/output types','The final screen color','How many loops to run'],0,'Correct! A prototype tells C the function name, its inputs, and its return type.']},
  {title:'Character input and output',short:'Read or show one character at a time.',mins:6,icon:'A',lead:'Oka letter ni keyboard nunchi teesukoni screen meeda chupinchachu!',explain:'getchar reads one character from input. putchar shows one character. Store the result in an int so it can also represent the special end-of-input value.',code:['int letter = getchar();','putchar(letter);','// Input: A  Output: A'],quiz:['Which function reads one character?',['getchar','putchar','strlen'],0,'Right! getchar reads one character from input.']},
  {title:'String library basics',short:'Measure and compare text with string tools.',mins:7,icon:'abc',lead:'Words ni count cheyyadaniki, compare cheyyadaniki ready helpers unnayi!',explain:'The string.h header has helpers such as strlen and strcmp. strlen counts characters before the ending marker. strcmp compares two strings and tells whether they match.',code:['#include <string.h>','char name[] = "Mia";','int size = strlen(name);','// size is 3'],quiz:['What does strlen count?',['Characters in a string','Files on the computer','Loop rounds'],0,'Correct! strlen counts the characters in a string before its ending marker.']},
  {title:'Bitwise operators',short:'Work with the 1s and 0s inside integers.',mins:7,icon:'01',lead:'Numbers lopala 1s and 0s untayi; bitwise tools vatini check chestayi!',explain:'Bitwise operators work on the binary bits of whole numbers. For example, 5 is 0101 and 3 is 0011; 5 & 3 keeps bits that are 1 in both, giving 1.',code:['int both = 5 & 3;','int either = 5 | 3;','// both is 1'],quiz:['What does bitwise & keep?',['Bits that are 1 in both numbers','Only letters','Every bit is removed'],0,'Yes! Bitwise & keeps the positions where both numbers have a 1.']},
  {title:'Variable lifetime with static',short:'Keep a local value between function calls.',mins:6,icon:'∞',lead:'Konni local values function ayyaka kuda save avvali; static help chestundi!',explain:'A normal local variable starts fresh each time its function runs. A static local variable keeps its value between calls, while still being usable only inside that function.',code:['void visit(void) {','  static int count = 0;','  count++;','}'],quiz:['What does a static local variable do?',['Keeps its value between calls','Becomes a text string','Deletes itself each line'],0,'Correct! A static local variable remembers its value between function calls.']},
  {title:'Search an array',short:'Look for one value by checking items in order.',mins:6,icon:'⌕',lead:'Row lo manaki kavalsina value unda ani one by one chuddam!',explain:'Linear search checks the first item, then the next, until it finds the target or reaches the end. Keep the index so you know where the value was found.',code:['int target = 90;','for (int i = 0; i < 3; i++) {','  if (marks[i] == target) printf("Found");','}'],quiz:['How does a linear search begin?',['By checking the first item','By deleting the array','By changing every value'],0,'Right! A linear search checks items one by one, starting at the first item.']},
  {title:'Sort an array',short:'Put values in order with simple comparisons.',mins:7,icon:'↕',lead:'Small numbers mundu, big numbers tarvata arrange cheyyachu!',explain:'A beginner bubble sort compares nearby values and swaps them when they are out of order. Repeating the passes moves larger values toward the end.',code:['if (values[i] > values[i + 1]) {','  int temp = values[i];','  values[i] = values[i + 1];','  values[i + 1] = temp;','}'],quiz:['When should nearby values be swapped in this example?',['When the left value is bigger','When they have letters','Every time no matter what'],0,'Correct! Swap the pair when the left value is bigger so smaller values move first.']},
  {title:'Command-line arguments',short:'Give a program words when it starts.',mins:7,icon:'argv',lead:'Program start ayyetappudu extra words pampinchachu!',explain:'main can receive argc and argv. argc tells how many words arrived. argv is a list of those words; argv[0] is usually the program name.',code:['int main(int argc, char *argv[]) {','  printf("%d", argc);','  return 0;','}'],quiz:['What does argc tell us?',['How many command-line words arrived','How many files are open','How many functions exist'],0,'Exactly! argc stores the number of command-line arguments.']},
  {title:'Structures',short:'Group different kinds of information together.',mins:8,icon:'▧',lead:'struct ante related details ni oka record lo kalipi pettadam!',explain:'struct Student can hold a name and an age together, even though they have different types. Make one student variable, then use dot . to reach each part. It is like one school form with many labeled boxes.',code:['struct Student {','  char name[20];','  int age;','};','struct Student s = {"Mia", 12};','printf("%s %d", s.name, s.age);'],quiz:['What does a struct help us do?',['Group related values of different types','Repeat one instruction','Print only numbers'],0,'Exactly! A structure groups related information, like a student name and age, in one record.']},
  {title:'Unions',short:'Let different values share one memory space.',mins:7,icon:'⋃',lead:'Union lo different type values same memory space share chestayi!',explain:'A union can hold different kinds of values, but its members share the same memory. Use the member that currently holds the value. A struct gives each member its own space.',code:['union Number {','  int whole;','  float decimal;','};','union Number item = {.whole = 7};','printf("%d", item.whole);'],quiz:['How do union members use memory?',['They share the same space','Each gets a separate file','They are all printed at once'],0,'Correct! Union members share memory, so use the member that currently holds the value.']},
  {title:'File handling',short:'Save, read, and close information in files.',mins:8,icon:'▤',lead:'Program close ayina data kavala? File lo save cheddam!',explain:'FILE points to an open file. fopen opens it: use w to write or r to read. Check for NULL before using it. fprintf writes, fscanf reads, and fclose closes it safely.',code:['#include <stdio.h>','int main(void) {','  FILE *file = fopen("notes.txt", "w");','  if (file != NULL) {','    fprintf(file, "Hello!\\n");','    fclose(file);','  }','  return 0;','}'],quiz:['Which function closes an open file?',['fclose','fopen','printf'],0,'Right! fclose closes the file after you finish reading or writing.']}
];
const modules=baseModules.flatMap((base,baseIndex)=>[
  {base,stage:0,title:`${base.title} · Simple idea`,short:base.short,lead:base.lead,explain:base.explain,code:base.code,quiz:base.quiz},
  {base,stage:1,title:`${base.title} · See how it works`,short:`Follow the ${base.title.toLowerCase()} example, one step at a time.`,lead:`${base.lead} Ippudu example ni kalisi chuddam.`,explain:`Read the example from top to bottom. Notice how each line uses this idea: ${base.short}`,code:base.code,quiz:[`Which idea is this lesson about?`,[base.title,'Changing a webpage color','Choosing a music track'],0,base.quiz[3]]},
  {base,stage:2,title:`${base.title} · Try an example`,short:`Practice ${base.title.toLowerCase()} with a tiny example.`,lead:`${base.lead} Ippudu nee turn.`,explain:`Trace the example line by line. Guess the result, then run it in the compiler. ${base.short}`,code:base.code,quiz:[`What is the best way to learn ${base.title.toLowerCase()}?`,['Read each line and try the small example','Skip the example and guess','Remove every name from the code'],0,base.quiz[3]]}
]).map((m,i)=>({...m,icon:m.base.icon,mins:m.base.mins,label:`MODULE ${String(i+1).padStart(3,'0')}`,baseIndex:Math.floor(i/3),caption:m.explain,explanation:m.explain,next:null}));
modules.forEach((m,i)=>{m.next=modules[i+1]?.title||'Course complete!';});
const lessonPracticeSources={
  'What is programming?':`#include <stdio.h>\nint main(void) {\n  printf("Step 1: plan\\nStep 2: give instructions\\nStep 3: see the result\\n");\n  return 0;\n}`,
  'Meet the C language':`#include <stdio.h>\nint main(void) {\n  printf("Hello from C!\\n");\n  printf("C gives instructions to a computer.\\n");\n  return 0;\n}`,
  'Compiler and run cycle':`#include <stdio.h>\nint main(void) {\n  int apples = 3;\n  printf("The program ran. Apples: %d\\n", apples);\n  return 0;\n}`,
  'Your first C program':`#include <stdio.h>\nint main(void) {\n  printf("Hello, C!\\n");\n  return 0;\n}`,
  'Comments and statements':`#include <stdio.h>\nint main(void) {\n  // This line is a note for people.\n  printf("This statement runs.\\n");\n  return 0;\n}`,
  'Keywords and names':`#include <stdio.h>\nint main(void) {\n  int score = 10;\n  printf("score = %d\\n", score);\n  return 0;\n}`,
  'Variables':`#include <stdio.h>\nint main(void) {\n  int score = 5;\n  score = score + 2;\n  printf("My score is %d\\n", score);\n  return 0;\n}`,
  'C data types':`#include <stdio.h>\nint main(void) {\n  int age = 12;\n  float height = 1.5f;\n  char grade = 'A';\n  printf("Age %d, height %.1f, grade %c\\n", age, height, grade);\n  return 0;\n}`,
  'Constants':`#include <stdio.h>\nint main(void) {\n  const int DAYS = 7;\n  printf("One week has %d days.\\n", DAYS);\n  return 0;\n}`,
  'Show words with printf':`#include <stdio.h>\nint main(void) {\n  printf("Learning C is fun!\\n");\n  return 0;\n}`,
  'Format numbers':`#include <stdio.h>\nint main(void) {\n  int age = 12;\n  float height = 1.5f;\n  printf("Age: %d, height: %.1f\\n", age, height);\n  return 0;\n}`,
  'Read input with scanf':`#include <stdio.h>\nint main(void) {\n  int age;\n  printf("Type your age: ");\n  scanf("%d", &age);\n  printf("Next year you will be %d.\\n", age + 1);\n  return 0;\n}`,
  'Math operators':`#include <stdio.h>\nint main(void) {\n  int apples = 7, friends = 2;\n  printf("Total: %d\\n", apples + friends);\n  printf("Remainder: %d\\n", apples % friends);\n  return 0;\n}`,
  'Compare values':`#include <stdio.h>\nint main(void) {\n  int score = 80;\n  printf("Passed? %d\\n", score >= 50);\n  return 0;\n}`,
  'Logic: AND, OR, NOT':`#include <stdio.h>\nint main(void) {\n  int age = 12;\n  int inSchoolRange = age >= 6 && age <= 18;\n  printf("In school age range? %d\\n", inSchoolRange);\n  return 0;\n}`,
  'Convert a value':`#include <stdio.h>\nint main(void) {\n  int total = 5, people = 2;\n  float each = (float)total / people;\n  printf("Each gets %.1f\\n", each);\n  return 0;\n}`,
  'Make a choice with if':`#include <stdio.h>\nint main(void) {\n  int score = 75;\n  if (score >= 50) printf("Pass!\\n");\n  return 0;\n}`,
  'if and else':`#include <stdio.h>\nint main(void) {\n  int number = 4;\n  if (number % 2 == 0) printf("Even\\n");\n  else printf("Odd\\n");\n  return 0;\n}`,
  'More choices: else if':`#include <stdio.h>\nint main(void) {\n  int mark = 82;\n  if (mark >= 90) printf("A\\n");\n  else if (mark >= 75) printf("B\\n");\n  else printf("Keep practising\\n");\n  return 0;\n}`,
  'Choose with switch':`#include <stdio.h>\nint main(void) {\n  int day = 2;\n  switch (day) {\n    case 1: printf("Monday\\n"); break;\n    case 2: printf("Tuesday\\n"); break;\n    default: printf("Another day\\n");\n  }\n  return 0;\n}`,
  'Repeat with while':`#include <stdio.h>\nint main(void) {\n  int count = 1;\n  while (count <= 3) { printf("%d\\n", count); count++; }\n  return 0;\n}`,
  'Repeat at least once: do-while':`#include <stdio.h>\nint main(void) {\n  int count = 1;\n  do { printf("%d\\n", count); count++; } while (count <= 3);\n  return 0;\n}`,
  'Count with for':`#include <stdio.h>\nint main(void) {\n  for (int count = 1; count <= 3; count++) printf("%d\\n", count);\n  return 0;\n}`,
  'break and continue':`#include <stdio.h>\nint main(void) {\n  for (int i = 1; i <= 5; i++) {\n    if (i == 2) continue;\n    if (i == 4) break;\n    printf("%d\\n", i);\n  }\n  return 0;\n}`,
  'Loops inside loops':`#include <stdio.h>\nint main(void) {\n  for (int row = 1; row <= 2; row++) {\n    for (int col = 1; col <= 3; col++) printf("* ");\n    printf("\\n");\n  }\n  return 0;\n}`,
  'Functions':`#include <stdio.h>\nvoid sayHi(void) { printf("Hi!\\n"); }\nint main(void) { sayHi(); return 0; }`,
  'Inputs and return values':`#include <stdio.h>\nint add(int a, int b) { return a + b; }\nint main(void) { printf("Answer: %d\\n", add(2, 3)); return 0; }`,
  'Variable scope':`#include <stdio.h>\nint shared = 4;\nint main(void) {\n  int local = 2;\n  printf("Shared %d, local %d\\n", shared, local);\n  return 0;\n}`,
  'Arrays':`#include <stdio.h>\nint main(void) {\n  int scores[3] = {70, 80, 90};\n  printf("First: %d, last: %d\\n", scores[0], scores[2]);\n  return 0;\n}`,
  'Loop through an array':`#include <stdio.h>\nint main(void) {\n  int scores[] = {70, 80, 90};\n  for (int i = 0; i < 3; i++) printf("%d\\n", scores[i]);\n  return 0;\n}`,
  'Two-dimensional arrays':`#include <stdio.h>\nint main(void) {\n  int seats[2][2] = {{1, 2}, {3, 4}};\n  printf("Row 2, seat 1: %d\\n", seats[1][0]);\n  return 0;\n}`,
  'Text with strings':`#include <stdio.h>\nint main(void) {\n  char name[] = "Mia";\n  printf("Hello, %s!\\n", name);\n  return 0;\n}`,
  'Pointers: an address':`#include <stdio.h>\nint main(void) {\n  int score = 10;\n  int *address = &score;\n  printf("Value: %d\\n", *address);\n  return 0;\n}`,
  'Use pointers safely':`#include <stdio.h>\nint main(void) {\n  int score = 10;\n  int *address = &score;\n  if (address != NULL) printf("Safe value: %d\\n", *address);\n  return 0;\n}`,
  'Enums and typedef':`#include <stdio.h>\ntypedef enum { RED, BLUE } Color;\nint main(void) { Color chosen = BLUE; printf("Color code: %d\\n", chosen); return 0; }`,
  'Recursion':`#include <stdio.h>\nint countdown(int n) { if (n == 0) return 0; printf("%d\\n", n); return countdown(n - 1); }\nint main(void) { countdown(3); return 0; }`,
  'Preprocessor and macros':`#include <stdio.h>\n#define DOUBLE(n) ((n) * 2)\nint main(void) { printf("Double: %d\\n", DOUBLE(4)); return 0; }`,
  'Dynamic memory basics':`#include <stdio.h>\n#include <stdlib.h>\nint main(void) {\n  int *number = malloc(sizeof(int));\n  if (number == NULL) return 1;\n  *number = 7; printf("%d\\n", *number); free(number);\n  return 0;\n}`,
  'Function prototypes':`#include <stdio.h>\nint add(int, int);\nint main(void) { printf("Sum: %d\\n", add(3, 4)); return 0; }\nint add(int a, int b) { return a + b; }`,
  'Character input and output':`#include <stdio.h>\nint main(void) {\n  int letter = getchar();\n  if (letter != EOF) putchar(letter);\n  return 0;\n}`,
  'String library basics':`#include <stdio.h>\n#include <string.h>\nint main(void) {\n  char word[] = "C language";\n  printf("Letters: %zu\\n", strlen(word));\n  return 0;\n}`,
  'Bitwise operators':`#include <stdio.h>\nint main(void) {\n  int both = 5 & 3;\n  printf("5 AND 3 = %d\\n", both);\n  return 0;\n}`,
  'Variable lifetime with static':`#include <stdio.h>\nvoid visit(void) { static int count = 0; count++; printf("Visit %d\\n", count); }\nint main(void) { visit(); visit(); return 0; }`,
  'Search an array':`#include <stdio.h>\nint main(void) {\n  int values[] = {4, 8, 2}, target = 8, found = 0;\n  for (int i = 0; i < 3; i++) if (values[i] == target) found = 1;\n  printf("Found? %d\\n", found);\n  return 0;\n}`,
  'Sort an array':`#include <stdio.h>\nint main(void) {\n  int values[] = {3, 1, 2};\n  for (int i = 0; i < 3; i++) for (int j = 0; j < 2 - i; j++) if (values[j] > values[j + 1]) { int t = values[j]; values[j] = values[j + 1]; values[j + 1] = t; }\n  printf("Sorted: %d %d %d\\n", values[0], values[1], values[2]);\n  return 0;\n}`,
  'Command-line arguments':`#include <stdio.h>\nint main(int argc, char *argv[]) {\n  printf("Number of arguments: %d\\n", argc);\n  printf("Program name: %s\\n", argv[0]);\n  return 0;\n}`,
  'Structures':`#include <stdio.h>\nstruct Student { char name[20]; int age; };\nint main(void) {\n  struct Student child = {"Mia", 12};\n  printf("%s is %d\\n", child.name, child.age);\n  return 0;\n}`,
  'Unions':`#include <stdio.h>\nunion Number { int whole; float decimal; };\nint main(void) {\n  union Number value; value.whole = 7;\n  printf("Whole number: %d\\n", value.whole);\n  return 0;\n}`,
  'File handling':`#include <stdio.h>\nint main(void) {\n  FILE *file = fopen("lesson.txt", "w");\n  if (file == NULL) return 1;\n  fprintf(file, "C practice\\n");\n  fclose(file);\n  puts("Saved a line to lesson.txt");\n  return 0;\n}`
};
function buildPracticeExamples(base){
  const source=lessonPracticeSources[base.title]||`#include <stdio.h>\nint main(void) { printf("${base.title}\\n"); return 0; }`;
  let changed=false;
  const variation=source.replace(/\b(int|float|double)\s+([A-Za-z_]\w*)\s*=\s*(-?\d+(?:\.\d+)?)/g,(match,type,name,value)=>{
    if(changed||/^(i|j|row|col|index)$/i.test(name))return match;
    changed=true;return `${type} ${name} = ${Number(value)+2}`;
  });
  let second=changed?variation:source.replace(/(printf|puts)\("([^"]*)"/,(match,fn,value)=>`${fn}("Try again: ${value}"`);
  if(!changed&&second===source)second=source.replace('putchar(letter);','putchar(letter); putchar(letter);');
  return [
    {title:'Complete example',note:`A full C program for ${base.title.toLowerCase()}. Read it, copy it, then run it in the compiler.`,code:source},
    {title:'Try another example',note:'Same topic, one small change. Notice how the program result changes.',code:second}
  ];
}
let quizItems=[];
function beginCourseQuiz(){
  const bank=modules.map(m=>({q:m.quiz[0],hint:m.short,a:m.quiz[1],correct:m.quiz[2],explain:m.quiz[3]}));
  quizItems=[...bank].sort(()=>Math.random()-.5).slice(0,10);quizIndex=0;quizScore=0;renderQuiz();
}
const gameRounds = [
  {code:'printf("C is fun!");', options:['C is fun!','printf("C is fun!");','Nothing'], answer:0, hint:'printf shows the words inside the double quotes.', why:'printf displays the text inside the quotation marks.'},
  {code:'int stars = 3;\nprintf("%d", stars);', options:['stars','3','%d'], answer:1, hint:'%d is a placeholder. Look at the value stored in stars.', why:'%d is a placeholder for an integer. Its value here is 3.'},
  {code:'printf("Go!");\nprintf(" C!");', options:['Go! C!','C! Go!','Go!'], answer:0, hint:'C runs the first printf, then the second one.', why:'The two printf calls run in order, so both messages appear.'},
  {code:'int n = 4;\nif (n > 2) printf("Yes");', options:['No','Yes','4'], answer:1, hint:'Check whether 4 is bigger than 2.', why:'4 is greater than 2, so the if body prints Yes.'}
];
const codeOrderRounds = [
  {goal:'Make the program print Hi!',lines:['#include <stdio.h>','int main() {','  printf("Hi!");','  return 0;','}'],shuffled:[3,0,4,2,1]},
  {goal:'Make a variable, then show its value.',lines:['int score = 10;','printf("%d", score);'],shuffled:[1,0]},
  {goal:'Check a score, then print Pass.',lines:['if (score >= 50) {','  printf("Pass");','}'],shuffled:[2,1,0]}
];
const bugRounds = [
  {lead:'Which line needs a semicolon?',lines:['int main() {','  printf("Hi!")','  return 0;','}'],options:['Line 1','Line 2','Line 3'],answer:1,why:'Line 2 is a C statement, so it needs a semicolon: printf("Hi!");'},
  {lead:'Which line has the wrong comparison?',lines:['int score = 80;','if (score = 50) {','  printf("Pass");','}'],options:['Line 1','Line 2','Line 3'],answer:1,why:'Line 2 should compare with == or >=. A single = changes the value.'},
  {lead:'Which line is missing the input address?',lines:['int age;','scanf("%d", age);','printf("%d", age);'],options:['Line 1','Line 2','Line 3'],answer:1,why:'scanf needs the variable address: scanf("%d", &age);'}
];
const storageKey = 'cspark-progress-v2';
let completed = new Set();
let gameIndex = 0;
let gameMode = 'output';
let codeOrderSelected = [];
let gameScore = {output:0,order:0,bug:0};
let gameSolved = false;
let quizIndex = 0;
let quizScore = 0;
let currentModule = 0;
let currentSlide = 0;
let currentSlides = [];
let moduleQuizQuestions = [];
let moduleQuizIndex = 0;
let moduleQuizScore = 0;
let moduleSearchTerm = '';
let compilerReturnLesson = null;
let currentPracticeExamples = [];
let currentPracticeExample = 0;
let readerSpeechRun = 0;
let readerSpeechActive = false;
const compilerSamples={
  hello:'#include <stdio.h>\n\nint main() {\n    printf("Hello, C!");\n    return 0;\n}',
  variables:'#include <stdio.h>\n\nint main() {\n    int score = 5;\n    printf("My score is %d", score);\n    return 0;\n}',
  if:'#include <stdio.h>\n\nint main() {\n    int score = 75;\n    if (score >= 50) {\n        printf("You passed!");\n    } else {\n        printf("Try again!");\n    }\n    return 0;\n}'
};
try { completed = new Set(JSON.parse(localStorage.getItem(storageKey) || '[]')); } catch (_) {}

const $ = (q, root=document) => root.querySelector(q);
const $$ = (q, root=document) => [...root.querySelectorAll(q)];
function escapeHtml(value){return String(value).replace(/[&<>"']/g, c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
function saveProgress(){ try { localStorage.setItem(storageKey, JSON.stringify([...completed])); } catch (_) {} renderProgress(); }
function goTo(view){
  $$('.view').forEach(v=>v.classList.toggle('active-view',v.id===`view-${view}`));
  $$('.nav-link').forEach(b=>b.classList.toggle('active',b.dataset.view===view));
  const labels={home:'Home',about:'About course',lessons:'Lessons',compiler:'C compiler',games:'Play zone',quiz:'Course quiz',progress:'My progress'};
  $('#crumb-current').textContent=labels[view]||'Home';
  if(view==='quiz') beginCourseQuiz(); if(view==='games') renderGame();
  const compilerOpen=view==='compiler';$('#compiler-fab').hidden=compilerOpen;$('#chat-fab').hidden=compilerOpen;
  if(view==='compiler') updateLineNumbers();
  window.scrollTo({top:0,behavior:'smooth'});
}
async function practiceFromLesson(code){
  const inLesson=$('#lesson-modal').open;
  let copied=false;
  if(typeof code==='string'&&code){try{await navigator.clipboard.writeText(code);copied=true;}catch(_){}}
  compilerReturnLesson=inLesson?{module:currentModule,slide:currentSlide,practice:!$('#reader-practice').hidden,practiceIndex:currentPracticeExample,quiz:!$('#module-quiz').hidden,quizResult:!$('#module-quiz-result').hidden,quizIndex:moduleQuizIndex,quizScore:moduleQuizScore}:null;
  if(inLesson)$('#lesson-modal').close();
  const handoff=$('#compiler-handoff');
  if(handoff){handoff.hidden=!(typeof code==='string'&&code);if(!handoff.hidden)handoff.textContent=copied?'Example copied. Paste it into the compiler, then press Compile & Run.':'Clipboard is blocked. Return to the lesson, select and copy the code, then paste it into the compiler.';}
  $('#return-to-lesson').hidden=!compilerReturnLesson;
  goTo('compiler');
}
function returnFromCompiler(){
  const saved=compilerReturnLesson;compilerReturnLesson=null;$('#return-to-lesson').hidden=true;
  if(!saved){goTo('lessons');return;}
  goTo('lessons');openLesson(saved.module);currentSlide=Math.min(saved.slide,currentSlides.length-1);renderLessonSlide();
  if(saved.practice)showModulePractice(saved.practiceIndex);
  if(saved.quiz){
    moduleQuizIndex=saved.quizIndex;moduleQuizScore=saved.quizScore;
    $('#reader-slides').hidden=true;$('#module-quiz').hidden=false;
    $('#module-quiz-questions').hidden=saved.quizResult;$('#module-quiz-result').hidden=!saved.quizResult;
    if(saved.quizResult)$('#module-quiz-result-score').textContent=saved.quizScore+' / 5';else renderModuleQuestion();
  }
}
function updateLineNumbers(){
  const editor=$('#c-code-editor'),gutter=$('#code-line-numbers');if(!editor||!gutter)return;
  const count=Math.max(1,editor.value.split(/\r?\n/).length);
  gutter.textContent=Array.from({length:count},(_,i)=>i+1).join('\n');
  gutter.scrollTop=editor.scrollTop;
}
function makeModuleCard(m,i){
  const done=completed.has(i);
  return `<article class="module-card" data-module="${i}" tabindex="0" role="button" aria-label="Open ${escapeHtml(m.title)}"><div class="module-top"><span class="module-number">${String(i+1).padStart(2,'0')} / ${String(modules.length).padStart(2,'0')}</span><span class="module-icon">${m.icon}</span></div><h3>${escapeHtml(m.title)}</h3><p>${escapeHtml(m.short)}</p><div class="module-bottom"><span>◷ ${m.mins} min</span><span class="${done?'module-done':''}">${done?'✓ Done':'Start lesson →'}</span></div></article>`;
}
function renderModules(){
  const featured=modules.map((m,i)=>({m,i})).filter(x=>x.m.stage===0).slice(0,3);
  $('#home-modules').innerHTML=featured.map(x=>makeModuleCard(x.m,x.i)).join('');
  const visible=modules.map((m,i)=>({m,i})).filter(x=>`${x.m.title} ${x.m.short}`.toLowerCase().includes(moduleSearchTerm));
  $('#module-count').textContent=`${visible.length} of ${modules.length} modules`;
  $('#lesson-list').innerHTML=visible.map(({m,i})=>`<article class="lesson-row" data-module="${i}" tabindex="0" role="button"><span class="lesson-row-number">${completed.has(i)?'✓':String(i+1).padStart(3,'0')}</span><div><h3>${escapeHtml(m.title)}</h3><p>${escapeHtml(m.short)}</p></div><div class="lesson-row-meta"><span>${completed.has(i)?'✓ Completed':'Open slides →'}</span></div></article>`).join('');
}
function renderProgress(){
  const n=completed.size, pct=Math.round(n/modules.length*100);
  $('#progress-count').textContent=n; $('#progress-percent').textContent=`${pct}%`; $('#big-progress-percent').textContent=`${pct}%`;
  $('#course-total').textContent=modules.length;
  $('#course-nav-total').textContent=modules.length;$('#course-module-total-title').textContent=modules.length;$('#about-module-total').textContent=modules.length;
  $('#progress-ring').style.background=`conic-gradient(var(--mint) ${pct*3.6}deg,#252e43 ${pct*3.6}deg)`;
  $('#big-progress-ring').style.background=`conic-gradient(var(--mint) ${pct*3.6}deg,#252e43 ${pct*3.6}deg)`;
  $('#progress-title').textContent=n===modules.length?'C course complete!':n?`${n} small ${n===1?'win':'wins'} so far.`:'Your first step is waiting.';
  $('#progress-description').textContent=n===modules.length?'You’ve built a strong C foundation. Keep making little programs!':n?'Keep going at your own pace. Your next lesson is ready.':'Finish a lesson to see your progress bloom here.';
  $('#progress-checklist').innerHTML=modules.map((m,i)=>`<div class="check-row ${completed.has(i)?'done':''}"><span class="checkmark">${completed.has(i)?'✓':String(i+1).padStart(2,'0')}</span><div><strong>${escapeHtml(m.title)}</strong><small>${escapeHtml(m.short)}</small></div><span class="check-status">${completed.has(i)?'DONE':`${m.mins} MIN`}</span></div>`).join('');
  renderModules();
}
function describeExampleStep(base,lines,index){
  const line=String(lines[index]||'').trim().replace(/\s+/g,' '),previous=String(lines[index-1]||'').trim();
  const numbered=line.match(/^\d+[.)]\s*(.+)$/);
  if(numbered){const action=numbered[1];const body=/read|look/i.test(action)?'First, look at the instructions so you know what to do.':/show|display|print/i.test(action)?'This step shows the result after the earlier instructions are followed.':'The computer follows instructions from top to bottom. This is the next action.';return {title:action,body};}
  if(/^#include\b/.test(line))return {title:'Load the C input/output tools',body:'This lets the program use tools such as printf to show text.'};
  if(/^(?:int|void)\s+main\s*\(/.test(line))return {title:'Start the program',body:'C begins running the instructions inside main().' };
  if(/^(?:void|int|float|double|char)\s+[A-Za-z_]\w*\s*\([^;]*\)\s*\{/.test(line))return {title:'Define a function',body:'This names a group of instructions that the program can run.'};
  if(/^struct\s+(\w+)\s*\{/.test(line)){const name=line.match(/^struct\s+(\w+)/)[1];return {title:`Define the ${name} record`,body:'The fields below belong together as one named record.'};}
  if(/^union\s+(\w+)\s*\{/.test(line)){const name=line.match(/^union\s+(\w+)/)[1];return {title:`Define the ${name} union`,body:'Its members can use the same memory space.'};}
  if(/^struct\s+(\w+)\s+(\w+)\s*=/.test(line)){const [,type,name]=line.match(/^struct\s+(\w+)\s+(\w+)\s*=/);return {title:`Create a ${type} record`,body:`${name} stores one complete ${type} record.`};}
  if(/^union\s+(\w+)\s+(\w+)\s*=/.test(line)){const [,type,name]=line.match(/^union\s+(\w+)\s+(\w+)\s*=/);return {title:`Create a ${type} union`,body:`${name} stores one active ${type} member at a time.`};}
  if(/\bfopen\s*\(/.test(line))return {title:'Open a file',body:'fopen connects the program to a file so it can read or write.'};
  if(/\bfprintf\s*\(/.test(line))return {title:'Write to the file',body:'fprintf sends the given text or values into the open file.'};
  if(/\bfscanf\s*\(/.test(line))return {title:'Read from the file',body:'fscanf takes formatted data from the open file.'};
  if(/\bfclose\s*\(/.test(line))return {title:'Close the file',body:'Close the file when the program has finished using it.'};
  if(/\bprintf\s*\(/.test(line)||/\bputs\s*\(/.test(line))return {title:'Show the result',body:'This line displays text or a value on the screen.'};
  if(/\bscanf\s*\(/.test(line))return {title:'Read what the learner types',body:'scanf reads the input and stores it at the variable address.'};
  if(/^else\s+if\s*\(/.test(line))return {title:'Check the next choice',body:'C tests this condition only when the earlier if condition was false.'};
  if(/^if\s*\(/.test(line))return {title:'Check a condition',body:'If this condition is true, C runs the instructions inside the braces.'};
  if(/^else\b/.test(line))return {title:'Choose the other path',body:'This block runs when the earlier if condition is false.'};
  if(/^switch\s*\(/.test(line))return {title:'Choose a matching case',body:'switch compares this value with the case labels below.'};
  if(/^case\b/.test(line))return {title:'Handle this matching value',body:'C runs this case when its value matches the switch value.'};
  if(/^default\s*:/.test(line))return {title:'Set the fallback choice',body:'default runs when none of the case values match.'};
  if(/^for\s*\(/.test(line))return {title:'Repeat with a for loop',body:'The for line sets up when the loop starts, checks, and changes.'};
  if(/^while\s*\(/.test(line))return {title:'Repeat while this is true',body:'C checks the condition before each loop and stops when it is false.'};
  if(/^do\b/.test(line))return {title:'Start a do-while loop',body:'This loop runs its block once before checking the condition.'};
  if(/^break\s*;/.test(line))return {title:'Stop this loop or case',body:'break exits the current loop or switch block.'};
  if(/^continue\s*;/.test(line))return {title:'Move to the next loop turn',body:'continue skips the remaining lines in this turn.'};
  if(/^return\b/.test(line))return {title:'Finish this function',body:'return sends the result back or ends the function.'};
  if(line==='{'||line.endsWith('{'))return {title:'Open this code block',body:'The opening brace groups the instructions that belong together.'};
  if(line==='}'||line==='};')return {title:'Close this code block',body:'The closing brace marks where this group of instructions ends.'};
  if(/^\/\//.test(line))return /output/i.test(line)?{title:'See the expected output',body:'This is a comment for people; C does not run it.'}:{title:'Read the code note',body:'Text after // is a note for people, not an instruction for C.'};
  if(/\b(?:malloc|calloc|realloc|free)\s*\(/.test(line))return {title:'Manage memory',body:'This line asks for memory or releases memory that is no longer needed.'};
  if(!/^(?:(?:const|unsigned|signed)\s+)*(?:int|float|double|char|long|short|size_t|FILE)\s+/.test(line)&&/\w+\s*\[[^\]]*\]/.test(line))return /\]\s*(?:=|\+=|-=|\+\+|--)/.test(line)?{title:'Update an array item',body:'The number in brackets selects which item gets changed.'}:{title:'Use an array item',body:'The number inside square brackets selects an item by its index.'};
  if(/\*\s*\w+\s*=/.test(line)||/\*\w+\s*=/.test(line))return {title:'Store an address in a pointer',body:'A pointer keeps an address so the program can reach that value.'};
  if(/\*\w+/.test(line))return {title:'Use a value through a pointer',body:'The star accesses the value at the address stored in the pointer.'};
  if(/(?:->|\.\w)/.test(line))return {title:'Access a record field',body:'Use the field name to read or change one part of the record.'};
  if(/(?:\+\+|--)/.test(line))return {title:/\+\+/.test(line)?'Increase the value':'Decrease the value',body:'This operator changes the variable by one.'};
  if(/^(?:(?:const|unsigned|signed)\s+)*(?:int|float|double|char|long|short|size_t|FILE)\s+/.test(line)){
    const name=line.match(/\b([A-Za-z_]\w*)\s*(?:\[[^\]]*\])?\s*(?:=|;|,)/),variable=name?.[1]||'variable';
    const type=/^char\b/.test(line)?'text or a character':/^float\b|^double\b/.test(line)?'a decimal number':'a whole number';
    return {title:`Create ${variable}`,body:`This declares ${variable} to store ${type}.`};
  }
  if(/^[A-Za-z_]\w*(?:\[[^\]]+\])?\s*(?:=|\+=|-=|\*=|\/=)/.test(line)){
    const name=line.match(/^([A-Za-z_]\w*(?:\[[^\]]+\])?)/)?.[1]||'this variable';
    return {title:`Update ${name}`,body:'The calculation on the right becomes the new value on the left.'};
  }
  if(/^[A-Za-z_]\w*\s+[*&]?\s*[A-Za-z_]\w*\s*\(/.test(line))return {title:'Call a function',body:'This runs a named function and gives it the values shown in parentheses.'};
  if(/^(?:C code|Compiler|Running program)$/i.test(line))return {title:line==='Compiler'?'Translate the C code':line==='Running program'?'Run the finished program':'Write the C code',body:'These are the main stages that turn instructions into a running program.'};
  return {title:`Example line ${index+1}`,body:`This line is part of the ${base.title.toLowerCase()} example. Notice how it connects to the previous line: ${previous||'the start of the example'}.`};
}
function buildLessonSlides(m){
  const intro=m.stage===0
    ?{tag:'THE SIMPLE IDEA',title:'In simple words',body:`${m.lead} ${m.explain}`}
    :m.stage===1
      ?{tag:'FOLLOW THE EXAMPLE',title:'Watch each line do its job',body:`${m.base.short} Ippudu example ni line by line chuddam.`}
      :{tag:'YOUR TURN',title:'Trace the example',body:`Read each line and guess what it does. Compiler lo run chesi nee guess correct-o chudu.`};
  const steps=m.code.map((line,index)=>{
    if(/^[↓↘→←]+$/.test(String(line).trim()))return null;
    const detail=describeExampleStep(m.base,m.code,index);
    return {tag:`EXAMPLE · STEP ${index+1}`,title:detail.title,body:detail.body,code:line};
  }).filter(Boolean);
  return [intro,...steps,
    {tag:'QUICK RECAP',title:'Remember this',body:`${m.base.short} Try the idea in the compiler.`}
  ];
}
function renderModulePractice(){
  const example=currentPracticeExamples[currentPracticeExample];if(!example)return;
  stopReaderSpeech();$('#practice-example-count').textContent=`EXAMPLE ${currentPracticeExample+1} OF ${currentPracticeExamples.length}`;
  $('#practice-example-title').textContent=example.title;$('#practice-example-note').textContent=example.note;$('#practice-example-code').textContent=example.code;
  $('#practice-previous-example').disabled=currentPracticeExample===0;
  $('#practice-next-example').disabled=currentPracticeExample===currentPracticeExamples.length-1;
  $('#practice-next-example').textContent=currentPracticeExample===currentPracticeExamples.length-1?'Last example ✓':'Next example →';
}
function showModulePractice(index=0){
  currentPracticeExamples=buildPracticeExamples(modules[currentModule].base);
  currentPracticeExample=Math.max(0,Math.min(index,currentPracticeExamples.length-1));
  $('#reader-slides').hidden=true;$('#reader-practice').hidden=false;$('#module-quiz').hidden=true;
  renderModulePractice();
}
function openLesson(i){
  currentModule=i;currentSlide=0;currentSlides=buildLessonSlides(modules[i]);currentPracticeExamples=buildPracticeExamples(modules[i].base);currentPracticeExample=0;
  $('#lesson-modal').dataset.accent=String(modules[i].baseIndex%3);$('#modal-module-label').textContent=modules[i].label;$('#modal-title').textContent=modules[i].title;
  $('#reader-slides').hidden=false;$('#reader-practice').hidden=true;$('#module-quiz').hidden=true;renderLessonSlide();if(!$('#lesson-modal').open)$('#lesson-modal').showModal();
}
function renderLessonSlide(){
  stopReaderSpeech();
  const slide=currentSlides[currentSlide],count=currentSlides.length;
  $('#reader-slide-count').textContent=`SLIDE ${currentSlide+1} OF ${count}`;$('#reader-slide-tag').textContent=slide.tag;
  $('#reader-slide-title').textContent=slide.title;$('#reader-slide-body').textContent=slide.body;
  $('#reader-code-wrap').hidden=!slide.code;$('#reader-code').textContent=slide.code||'';
  $('#reader-progress-fill').style.width=`${(currentSlide+1)/count*100}%`;
  $('#reader-back').disabled=currentSlide===0;
  $('#reader-next').textContent=currentSlide===count-1?'Try code examples →':'Next slide →';
}
function readerPageText(){
  if(!$('#reader-slides').hidden){
    const title=$('#reader-slide-title').textContent.trim(),body=$('#reader-slide-body').textContent.trim();
    return [title,body].filter(Boolean).join('. ');
  }
  if(!$('#reader-practice').hidden){return [$('#practice-example-title').textContent,$('#practice-example-note').textContent].filter(Boolean).join('. ');}
  if(!$('#module-quiz-result').hidden){
    return `Lesson complete. Your score is ${$('#module-quiz-result-score').textContent}. ${$('#module-quiz-result-copy').textContent}`;
  }
  const question=$('#module-quiz-question').textContent.trim();
  const choices=$$('#module-quiz-answers button').map((button,index)=>`${String.fromCharCode(65+index)}. ${button.textContent.trim()}`).join('. ');
  const feedback=$('#module-quiz-feedback').textContent.trim();
  return [question,choices,feedback].filter(Boolean).join('. ');
}
function preferredReaderVoice(text){
  const voices=window.speechSynthesis.getVoices();if(!voices.length)return null;
  const femaleName=/female|zira|heera|neerja|veena|samantha|karen|victoria|susan|jenny|aria|sonia|hazel|priya|ava|jenny|michelle|libby/i;
  const hasTelugu=/[\u0C00-\u0C7F]/.test(text);
  const matches=voice=>hasTelugu?voice.lang.toLowerCase().startsWith('te'):voice.lang.toLowerCase().startsWith('en-in');
  const english=voices.filter(voice=>voice.lang.toLowerCase().startsWith('en'));
  const preferred=voices.filter(matches);
  return preferred.find(voice=>femaleName.test(voice.name))||english.find(voice=>femaleName.test(voice.name))||preferred[0]||english[0]||null;
}
function readerSpeechChunks(text){
  const clean=text
    .replace(/\bsimple\s+ga\s+cheppalante\b[:,]?/gi,'సులభంగా చెప్పాలంటే')
    .replace(/\bcheppalante\b/gi,'to put it simply')
    .replace(/\bstep-by-step\s+ga\b/gi,'one step at a time')
    .replace(/\bslow-ga\b/gi,'slowly').replace(/\bclear-ga\b/gi,'clearly').replace(/\beasy-ga\b/gi,'easily')
    .replace(/\bga\b/gi,'గా')
    .replace(/\s+/g,' ').replace(/\bC\b/g,'C language').replace(/([a-zA-Z])[-–]([a-zA-Z])/g,'$1 $2').trim();
  const parts=clean.match(/[\u0C00-\u0C7F]+(?:\s+[\u0C00-\u0C7F]+)*|[^\u0C00-\u0C7F]+/g)||[],chunks=[];
  for(const part of parts){
    if(/[\u0C00-\u0C7F]/.test(part)){chunks.push(part.trim());continue;}
    const sentences=part.match(/[^.!?]+[.!?]?/g)||[part];let current='';
    for(const sentence of sentences){
      const words=sentence.trim().split(/\s+/).filter(Boolean);
      for(const word of words){
        if(current&&`${current} ${word}`.length>360){chunks.push(current);current=word;}
        else current=current?`${current} ${word}`:word;
      }
      if(current&&/[.!?]$/.test(sentence.trim())){chunks.push(current);current='';}
    }
    if(current)chunks.push(current);
  }
  return chunks.filter(Boolean);
}
function setReaderSpeechIdle(){
  readerSpeechActive=false;
  const button=$('#reader-speak');if(button){button.textContent='🔊 Read this page';button.setAttribute('aria-pressed','false');}
}
function stopReaderSpeech(){
  readerSpeechRun++;readerSpeechActive=false;
  if('speechSynthesis' in window)window.speechSynthesis.cancel();
  const button=$('#reader-speak'),status=$('#reader-speech-status');
  if(button){button.textContent='🔊 Read this page';button.setAttribute('aria-pressed','false');}
  if(status)status.textContent='Read aloud · 1.5× speed';
}
function speakReaderPage(){
  if(!('speechSynthesis' in window)||!('SpeechSynthesisUtterance' in window)){
    $('#reader-speech-status').textContent='Read aloud is not available in this browser.';return;
  }
  if(readerSpeechActive||window.speechSynthesis.speaking){stopReaderSpeech();return;}
  const text=readerPageText(),chunks=readerSpeechChunks(text);if(!chunks.length)return;
  const run=++readerSpeechRun;let chunkIndex=0;
  const status=$('#reader-speech-status');
  status.textContent='Read aloud · 1.5× speed';
  readerSpeechActive=true;$('#reader-speak').textContent='■ Stop reading';$('#reader-speak').setAttribute('aria-pressed','true');
  window.speechSynthesis.cancel();
  const speakNext=()=>{
    if(run!==readerSpeechRun)return;
    if(chunkIndex>=chunks.length){setReaderSpeechIdle();status.textContent='Read aloud · 1.5× speed';return;}
    const chunk=chunks[chunkIndex++],voice=preferredReaderVoice(chunk),utterance=new SpeechSynthesisUtterance(chunk);
    if(voice){utterance.voice=voice;utterance.lang=voice.lang;status.textContent=`${voice.name} · 1.5× speed`;}
    else{utterance.lang=/[\u0C00-\u0C7F]/.test(chunk)?'te-IN':'en-IN';status.textContent=`${utterance.lang} voice · 1.5× speed`;}
    utterance.rate=1.5;utterance.pitch=1;utterance.volume=1;
    utterance.onend=speakNext;
    utterance.onerror=event=>{if(run===readerSpeechRun){setReaderSpeechIdle();status.textContent=event.error==='interrupted'?'Reading stopped · 1.5× speed':'Voice unavailable in this browser.';}};
    window.speechSynthesis.speak(utterance);
  };
  speakNext();
}
function makeQuestion(q,a,correct,explain,index){
  const shift=index%a.length,choices=[...a.slice(shift),...a.slice(0,shift)];
  return {q,a:choices,correct:(correct-shift+a.length)%a.length,explain};
}
function buildModuleQuestions(m){
  const base=m.base,first=makeQuestion(m.quiz[0],m.quiz[1],m.quiz[2],m.quiz[3],0);
  return [first,
    makeQuestion(`Which phrase best describes ${m.title.toLowerCase()}?`,[m.short,'A way to change the browser theme','A game with no instructions'],0,m.base.quiz[3],1),
    makeQuestion('Which line is part of the example you just read?',[m.code[0],'printf("Goodbye!");','return -1;'],0,`The example starts with: ${m.code[0]}`,2),
    makeQuestion('How should you learn this small idea?',['Read one step, then try the example','Skip every example','Memorize the whole screen at once'],0,`Take it slowly: ${m.short}`,3),
    makeQuestion(`What is the main thing to remember about ${base.title.toLowerCase()}?`,[base.quiz[3],'C ignores this idea','It only changes the page color'],0,base.quiz[3],4)
  ];
}
function startModuleQuiz(){
  moduleQuizQuestions=buildModuleQuestions(modules[currentModule]);moduleQuizIndex=0;moduleQuizScore=0;
  $('#reader-slides').hidden=true;$('#reader-practice').hidden=true;$('#module-quiz').hidden=false;$('#module-quiz-questions').hidden=false;$('#module-quiz-result').hidden=true;renderModuleQuestion();
}
function renderModuleQuestion(){
  stopReaderSpeech();
  const q=moduleQuizQuestions[moduleQuizIndex];$('#module-quiz-count').textContent=`QUESTION ${moduleQuizIndex+1} OF 5`;
  $('#module-quiz-question').textContent=`Chinna question! ${q.q}`;$('#module-quiz-answers').innerHTML=q.a.map((answer,index)=>`<button data-module-answer="${index}">${String.fromCharCode(65+index)} &nbsp; ${escapeHtml(answer)}</button>`).join('');
  $('#module-quiz-feedback').textContent='';$('#module-quiz-next').hidden=true;$('#module-quiz-progress-fill').style.width=`${moduleQuizIndex/5*100}%`;
}
function answerModuleQuiz(index){
  stopReaderSpeech();
  const q=moduleQuizQuestions[moduleQuizIndex],buttons=$$('#module-quiz-answers button');buttons.forEach(b=>b.disabled=true);
  const simpleTelugu=modules[currentModule].base.lead;
  if(index===q.correct){moduleQuizScore++;buttons[index].classList.add('correct');$('#module-quiz-feedback').textContent=`Correct, baagundi! ${q.explain} ${simpleTelugu}`;}
  else{buttons[index].classList.add('wrong');buttons[q.correct].classList.add('correct');$('#module-quiz-feedback').textContent=`Not quite, parvaledu. ${q.explain} ${simpleTelugu}`;}
  $('#module-quiz-next').hidden=false;$('#module-quiz-next').textContent=moduleQuizIndex===4?'See my result →':'Next question →';
}
function finishModuleQuiz(){
  stopReaderSpeech();
  completed.add(currentModule);saveProgress();$('#module-quiz-questions').hidden=true;$('#module-quiz-result').hidden=false;
  $('#module-quiz-result-score').textContent=`${moduleQuizScore} / 5`;
  $('#module-quiz-result-copy').textContent=moduleQuizScore===5?'Wonderful work! You got every answer.':`Good effort. You can try this quiz again, or keep going. Your score is saved.`;
}
function renderGame(){
  gameSolved=false;$('#game-result').textContent='';$('#game-extra').innerHTML='';$('#game-options').innerHTML='';
  $$('.game-mode-button').forEach(b=>b.classList.toggle('active',b.dataset.gameMode===gameMode));
  if(gameMode==='output'){
    const g=gameRounds[gameIndex%gameRounds.length];$('#game-eyebrow').textContent='GAME 01 · OUTPUT ORBIT';$('#game-title').innerHTML='Read the code.<br />Pick the output.';$('#game-description').textContent='What will the computer show? Choose one answer.';$('#game-snippet').textContent=g.code;
    $('#game-options').innerHTML=g.options.map((opt,i)=>`<button data-game-option="${i}">${escapeHtml(opt)}</button>`).join('');
    $('#game-extra').innerHTML='<button class="game-reset" id="show-game-hint">Show a hint</button><div class="game-hint" id="game-hint" hidden></div>';
  }else if(gameMode==='order'){
    const g=codeOrderRounds[gameIndex%codeOrderRounds.length];codeOrderSelected=[];$('#game-eyebrow').textContent='GAME 02 · CODE ORDER';$('#game-title').textContent='Put the code in order.';$('#game-description').textContent=g.goal;$('#game-snippet').textContent='Tap each code line in the order it should run.';
    $('#game-options').innerHTML=g.shuffled.map((lineIndex,i)=>`<button data-code-choice="${lineIndex}">${String.fromCharCode(65+i)} &nbsp; ${escapeHtml(g.lines[lineIndex])}</button>`).join('');
    $('#game-extra').innerHTML='<div class="code-order-picked" id="code-order-picked">Your order: tap code lines above</div><div class="game-extra-actions"><button class="button button-mint" id="check-code-order">Check order <span>✓</span></button><button class="game-reset" id="reset-code-order">Start over</button></div>';
  }else{
    const g=bugRounds[gameIndex%bugRounds.length];$('#game-eyebrow').textContent='GAME 03 · BUG FINDER';$('#game-title').textContent='Find the tiny bug.';$('#game-description').textContent=g.lead;$('#game-snippet').innerHTML=g.lines.map((line,i)=>`<div><i>${i+1}</i>${escapeHtml(line)}</div>`).join('');
    $('#game-options').innerHTML=g.options.map((opt,i)=>`<button data-bug-option="${i}">${escapeHtml(opt)}</button>`).join('');
  }
  $('#game-score').textContent=`${gameScore.output+gameScore.order+gameScore.bug} wins`;
}
function showGameResult(correct,message){$('#game-result').textContent=correct?`✳ ${message}`:`Have another look. ${message}`;$('#game-result').style.color=correct?'var(--mint)':'var(--violet)';}
function answerGame(i){const g=gameRounds[gameIndex%gameRounds.length],correct=i===g.answer;if(correct&&!gameSolved){gameScore.output++;gameSolved=true;}showGameResult(correct,g.why);$('#game-score').textContent=`${gameScore.output+gameScore.order+gameScore.bug} wins`;}
function chooseCodeLine(i){const g=codeOrderRounds[gameIndex%codeOrderRounds.length];if(codeOrderSelected.includes(i))return;codeOrderSelected.push(i);const options=$$('[data-code-choice]');options.find(b=>Number(b.dataset.codeChoice)===i).disabled=true;$('#code-order-picked').textContent=codeOrderSelected.map((lineIndex,index)=>`${index+1}. ${g.lines[lineIndex]}`).join('\n');}
function checkCodeOrder(){const g=codeOrderRounds[gameIndex%codeOrderRounds.length],correct=codeOrderSelected.length===g.lines.length&&codeOrderSelected.every((lineIndex,index)=>lineIndex===index);if(correct&&!gameSolved){gameScore.order++;gameSolved=true;}showGameResult(correct,correct?'Perfect! The computer follows these lines from top to bottom.':'Click all the lines, starting with the include line and finishing with the closing brace.');$('#game-score').textContent=`${gameScore.output+gameScore.order+gameScore.bug} wins`;}
function answerBug(i){const g=bugRounds[gameIndex%bugRounds.length],correct=i===g.answer;if(correct&&!gameSolved){gameScore.bug++;gameSolved=true;}showGameResult(correct,g.why);$('#game-score').textContent=`${gameScore.output+gameScore.order+gameScore.bug} wins`;}
function renderQuiz(){
  const card=$('#quiz-card');
  if(quizIndex>=quizItems.length){card.innerHTML=`<div class="quiz-finish"><div class="score-star">✳</div><h2>Quiz complete!</h2><p>You got ${quizScore} out of ${quizItems.length}. Every try helps your C-smarts grow.</p><button class="button button-mint" id="quiz-restart">Try again <span>↻</span></button></div>`;return;}
  const q=quizItems[quizIndex];card.innerHTML=`<div class="quiz-progress"><span>QUESTION ${quizIndex+1} OF ${quizItems.length}</span><span>✳ ${quizScore} right so far</span></div><div class="quiz-progress-track"><i style="width:${quizIndex/quizItems.length*100}%"></i></div><div style="height:18px"></div><h2 class="quiz-question">${escapeHtml(q.q)}</h2><p class="quiz-hint">Hint: ${escapeHtml(q.hint)}</p><div class="quiz-answers">${q.a.map((a,i)=>`<button data-quiz-answer="${i}">${String.fromCharCode(65+i)} &nbsp; ${escapeHtml(a)}</button>`).join('')}</div><div class="quiz-feedback" id="quiz-feedback" aria-live="polite"></div><button class="button button-mint quiz-next" id="quiz-next">${quizIndex===quizItems.length-1?'See my result':'Next question'} <span>→</span></button>`;
}
function answerQuiz(i){
  const q=quizItems[quizIndex],buttons=$$('[data-quiz-answer]');buttons.forEach(b=>b.disabled=true);
  if(i===q.correct){quizScore++;buttons[i].classList.add('correct');$('#quiz-feedback').textContent=`✓ ${q.explain}`;}else{buttons[i].classList.add('wrong');buttons[q.correct].classList.add('correct');$('#quiz-feedback').textContent=q.explain;}
  $('#quiz-next').classList.add('show');
}
function evaluateCExpression(expression,values,lineNumber){
  expression=expression.trim();
  const token=/\s*(>=|<=|==|!=|&&|\|\||[()+\-*/%<>!]|(?:\d+(?:\.\d*)?|\.\d+)|[A-Za-z_]\w*)/y;
  const tokens=[];let position=0;
  while(position<expression.length){token.lastIndex=position;const match=token.exec(expression);if(!match)throw new Error('Line '+lineNumber+': I could not read this expression: '+expression);tokens.push(match[1]);position=token.lastIndex;}
  let cursor=0;
  const peek=()=>tokens[cursor];
  const take=operator=>{if(peek()!==operator)return false;cursor++;return true;};
  const primary=()=>{
    const item=peek();
    if(item===undefined)throw new Error('Line '+lineNumber+': an expression is missing a value.');
    if(take('(')){const value=logicalOr();if(!take(')'))throw new Error('Line '+lineNumber+': add a closing parenthesis.');return value;}
    cursor++;
    if(/^\d/.test(item)||item.startsWith('.'))return Number(item);
    if(/^[A-Za-z_]/.test(item)){if(!(item in values))throw new Error('Line '+lineNumber+': I do not know the value of “'+item+'” yet. Declare it before using it.');if(typeof values[item]==='string')throw new Error('Line '+lineNumber+': text cannot be used in this math expression yet.');return values[item];}
    throw new Error('Line '+lineNumber+': please check this math expression.');
  };
  const unary=()=>{if(take('+'))return +unary();if(take('-'))return -unary();if(take('!'))return !unary();return primary();};
  const multiplicative=()=>{let value=unary();while(['*','/','%'].includes(peek())){const op=tokens[cursor++],right=unary();value=op==='*'?value*right:op==='/'?value/right:value%right;}return value;};
  const additive=()=>{let value=multiplicative();while(peek()==='+'||peek()==='-'){const op=tokens[cursor++],right=multiplicative();value=op==='+'?value+right:value-right;}return value;};
  const relational=()=>{let value=additive();while(['<','<=','>','>='].includes(peek())){const op=tokens[cursor++],right=additive();value=op==='<'?value<right:op==='<='?value<=right:op==='>'?value>right:value>=right;}return value;};
  const equality=()=>{let value=relational();while(peek()==='=='||peek()==='!='){const op=tokens[cursor++],right=relational();value=op==='=='?value===right:value!==right;}return value;};
  const logicalAnd=()=>{let value=equality();while(take('&&')){const right=equality();value=Boolean(value)&&Boolean(right);}return value;};
  const logicalOr=()=>{let value=logicalAnd();while(take('||')){const right=logicalAnd();value=Boolean(value)||Boolean(right);}return value;};
  const result=logicalOr();
  if(cursor!==tokens.length)throw new Error('Line '+lineNumber+': please check this math expression near “'+tokens[cursor]+'”.');
  if(typeof result==='number'&&!Number.isFinite(result))throw new Error('Line '+lineNumber+': this calculation is not a finite number.');
  return result;
}
function splitCProgramLines(body){
  const statements=[];let text='',line=1,textLine=1,quote='',escaped=false;
  const flush=()=>{if(text.trim())statements.push({text:text.trim(),line:textLine});text='';textLine=line;};
  for(let i=0;i<body.length;i++){
    const char=body[i];
    if(quote){text+=char;if(escaped)escaped=false;else if(char==='\\')escaped=true;else if(char===quote)quote='';if(char==='\n')line++;continue;}
    if(char==='"'||char==="'"){quote=char;text+=char;continue;}
    if(char==='/'&&body[i+1]==='/'){while(i<body.length&&body[i]!=='\n')i++;if(text.trim())flush();line++;textLine=line;continue;}
    if(char==='\n'||char==='\r'){if(text.trim())flush();if(char==='\n')line++;textLine=line;continue;}
    if(char===';'){text+=char;flush();continue;}
    if(char==='{'){text+=char;if(/^if\s*\([\s\S]*\)\s*\{$/.test(text.trim()))flush();continue;}
    if(char==='}'){
      if(text.trim())flush();
      let next=i+1;while(next<body.length&&/\s/.test(body[next]))next++;
      const elseStart=body.slice(next).match(/^else\s*\{/);
      if(elseStart){const between=body.slice(i+1,next);line+=(between.match(/\n/g)||[]).length;statements.push({text:'} else {',line:line});i=next+elseStart[0].length-1;textLine=line;}
      else statements.push({text:'}',line:line});
      continue;
    }
    if(!text.trim())textLine=line;text+=char;
  }
  flush();return statements;
}
function runCProgram(source){
  const clean=source.replace(/\/\*[\s\S]*?\*\//g,'').replace(/\r/g,'');
  const voidMain=clean.match(/\bvoid\s+main\s*\([^)]*\)\s*\{/);
  if(voidMain){const line=clean.slice(0,voidMain.index).split('\n').length;return {ok:false,text:`Line ${line}: this practice runner expects int main(), which is the standard C entry point. Change void main() to int main() and add return 0; before the closing brace.`};}
  const main=clean.match(/\bint\s+main\s*\([^)]*\)\s*\{([\s\S]*)\}\s*$/);
  if(!main)return {ok:false,text:'error: I could not find a complete int main() { ... } function. Check the spelling and closing brace.'};
  const variables=Object.create(null),output=[],lines=splitCProgramLines(main[1]),blocks=[];let active=true;
  const execute=(raw,lineNo)=>{
    let line=raw.trim().replace(/\/\/.*$/,'').trim();if(!line||line.startsWith('#'))return false;
    if(/^return\s+[^;]+;?$/.test(line)){if(!line.endsWith(';'))throw new Error(`Line ${lineNo}: add a semicolon after return.`);return true;}
    const declaration=line.match(/^(?:const\s+)?(int|float|double|char)(?:\s*\[\s*\])?\s+([A-Za-z_]\w*)\s*(?:=\s*(.*?))?;$/);
    if(declaration){const type=declaration[1],name=declaration[2],rawValue=declaration[3];let value=type==='char'?'':0;
      if(rawValue!==undefined){if(/^"(?:\\.|[^"])*"$/.test(rawValue))value=rawValue.slice(1,-1).replace(/\\n/g,'\n').replace(/\\"/g,'"');else if(/^'(?:\\.|[^'])'$/.test(rawValue))value=rawValue.slice(1,-1);else value=evaluateCExpression(rawValue,variables,lineNo);}
      if(type==='int'&&typeof value==='number')value=Math.trunc(value);variables[name]=value;return false;
    }
    const printf=line.match(/^printf\s*\(\s*"((?:\\.|[^"])*)"\s*(?:,\s*(.*?))?\s*\)\s*;$/);
    if(printf){let format=printf[1].replace(/\\n/g,'\n').replace(/\\t/g,'\t').replace(/\\"/g,'"');const args=printf[2]?printf[2].split(',').map(x=>evaluateCExpression(x.trim(),variables,lineNo)):[];let argIndex=0;format=format.replace(/%%|%[dfcs]/g,match=>{if(match==='%%')return '%';const value=args[argIndex++];if(value===undefined)throw new Error(`Line ${lineNo}: this printf needs a value for ${match}.`);if(match==='%d')return String(Math.trunc(Number(value)));if(match==='%f')return String(Number(value));if(match==='%c')return typeof value==='number'?String.fromCharCode(value):String(value).charAt(0);return String(value);});output.push(format);return false;}
    const puts=line.match(/^puts\s*\(\s*"((?:\\.|[^"])*)"\s*\)\s*;$/);if(puts){output.push(puts[1].replace(/\\n/g,'\n').replace(/\\"/g,'"')+'\n');return false;}
    const increment=line.match(/^([A-Za-z_]\w*)\s*(\+\+|--)\s*;$/);if(increment){const name=increment[1];if(!(name in variables))throw new Error(`Line ${lineNo}: declare “${name}” before changing it.`);variables[name]+=increment[2]==='++'?1:-1;return false;}
    const assignment=line.match(/^([A-Za-z_]\w*)\s*=\s*(.+);$/);if(assignment){const name=assignment[1];if(!(name in variables))throw new Error(`Line ${lineNo}: declare “${name}” before changing it.`);variables[name]=evaluateCExpression(assignment[2],variables,lineNo);return false;}
    throw new Error(`Line ${lineNo}: this beginner runner does not support “${line}” yet. Try variables, math, printf, puts, or if / else.`);
  };
  try{
    for(let i=0;i<lines.length;i++){
      const lineNo=lines[i].line;let line=lines[i].text.replace(/\/\/.*$/,'').trim();if(!line||line.startsWith('#'))continue;
      if(/^}\s*else\s*\{\s*$/.test(line)){const frame=blocks[blocks.length-1];if(!frame)throw new Error(`Line ${lineNo}: else needs a matching if.`);frame.inElse=true;frame.active=frame.parentActive&&!frame.condition;active=frame.active;continue;}
      const blockIf=line.match(/^if\s*\((.+)\)\s*\{\s*$/);if(blockIf){const parentActive=active,condition=parentActive?Boolean(evaluateCExpression(blockIf[1],variables,lineNo)):false;const frame={parentActive,condition,active:parentActive&&condition,inElse:false};blocks.push(frame);active=frame.active;continue;}
      const inlineIf=line.match(/^if\s*\(([^)]*)\)\s*(.+)$/);if(inlineIf){if(active&&Boolean(evaluateCExpression(inlineIf[1],variables,lineNo)))execute(inlineIf[2],lineNo);continue;}
      if(line==='}'){if(!blocks.length)throw new Error(`Line ${lineNo}: there is an extra closing brace.`);const frame=blocks.pop();active=frame.parentActive;continue;}
      if(active&&execute(line,lineNo))break;
    }
    if(blocks.length)throw new Error('error: one of your if blocks is missing a closing brace.');
    return {ok:true,text:output.join('')||'(Program finished with no printed output.)'};
  }catch(error){return {ok:false,text:error.message||'The code could not run. Check the lines and try again.'};}
}
function displayCompilerResult(){
  const result=runCProgram($('#c-code-editor').value);$('#compiler-output').textContent=result.text;
  $('#compiler-status').textContent=result.ok?'Program ran successfully.':'Please check your code.';
  $('#compiler-status').classList.toggle('error',!result.ok);$('#compiler-output-panel').classList.toggle('has-error',!result.ok);
}
let lastChatTopic='';
const botLessons=[
  {topic:'structures',keys:['structure','struct','record','dot operator','స్ట్రక్చర్','స్ట్రక్చర్స్'],answer:'Structure (struct) ante different kinds of related values ni one named record lo group cheyyadam. Student record lo name and age kalipi pettachu.',example:'struct Student { char name[20]; int age; };\nstruct Student s = {"Mia", 12};\ns.age gives 12.'},
  {topic:'pointers',keys:['pointer','address','dereference','*ptr','పాయింటర్'],answer:'Pointer stores a value address, value itself kaadu. &score address istundi; *ptr aa address follow chesi value ni chadavutundi.',example:'int score = 10;\nint *ptr = &score;\nprintf("%d", *ptr);  // 10'},
  {topic:'strings',keys:['string','text','word','char array','స్ట్రింగ్'],answer:'String ante characters row. C string end lo hidden zero marker untundi. Words ni double quotes lo raasi %s tho print chestam.',example:'char name[] = "Mia";\nprintf("Hi %s", name);'},
  {topic:'2d arrays',keys:['2d array','two-dimensional','two dimensional','2 dimensional'],answer:'2D array ante values ni table la rows and columns lo pettadam. First index row, second index column. C counting zero nunchi start avtundi.',example:'int grid[2][2] = {{1,2},{3,4}};\ngrid[1][0] is 3; second row, first column.'},
  {topic:'arrays',keys:['array','అర్రే'],answer:'Array ante same type values row of boxes lo store cheyyadam. C counting zero nunchi start avtundi, so first item index 0.',example:'int marks[3] = {80, 90, 75};\nmarks[0] is 80; marks[2] is 75.'},
  {topic:'functions',keys:['function','parameter','argument','return value','ఫంక్షన్'],answer:'Function ante peru unna small set of steps. Oka sari write chesi, aa name tho malli call cheyyachu. Parameters inputs; return result ni pampistundi.',example:'int add(int a, int b) {\n  return a + b;\n}\nadd(2, 3) gives 5.'},
  {topic:'loops',keys:['loop','for loop','while','do-while','do while','repeat','లూప్'],answer:'Loop instructions ni repeat chestundi. for loop lo start, check, update untayi. Condition eppudo false avvali, appude loop stop avtundi.',example:'for (int i=1; i<=3; i++) {\n  printf("Hi ");\n}\nOutput: Hi Hi Hi'},
  {topic:'break',keys:['break','continue','skip a round'],answer:'break loop ni complete-ga stop chestundi. continue current round migilina part skip chesi next round ki velthundi.',example:'if (i == 3) continue;\nif (i == 8) break;'},
  {topic:'if',keys:['if','else if','condition','choice','decision','ఇఫ్'],answer:'if oka true-or-false question check chestundi. True aithe if block run avtundi; false aithe else block run avvachu. Braces block start/end chupistayi.',example:'if (score >= 50) {\n  printf("Pass");\n} else {\n  printf("Try again");\n}'},
  {topic:'switch',keys:['switch','case','default'],answer:'switch fixed choices ni check chestundi. Matching case run avtundi. break aa case tarvata stop chestundi; default means no choice matched.',example:'switch(day) {\n case 1: printf("Mon"); break;\n default: printf("Other");\n}'},
  {topic:'input',keys:['scanf','input','keyboard','read a number','స్కాన్ఎఫ్'],answer:'scanf keyboard nunchi value chadivi variable lo store chestundi. %d means whole number. &age ante age variable address.',example:'int age;\nscanf("%d", &age);'},
  {topic:'output',keys:['printf','print','output','screen','show text','ప్రింట్'],answer:'printf screen meeda words or values chupistundi. Message double quotes lo pettu; statement end lo semicolon pettu.',example:'printf("Hello!");\nOutput: Hello!'},
  {topic:'format',keys:['%d','%f','%c','%s','format specifier','placeholder'],answer:'printf placeholder value type cheptundi: %d whole number, %f decimal number, %c one character, %s string. Placeholder and value order match avvali.',example:'int age = 12;\nprintf("Age: %d", age);'},
  {topic:'variables',keys:['variable','store a value','వేరియబుల్'],answer:'Variable ante peru unna box laanti place to store a value. int whole number type; = value assign chestundi. Later value change cheyyachu.',example:'int score = 10;\nscore = 12;  // score ippudu 12'},
  {topic:'types',keys:['data type','datatype','int','float','double','char'],answer:'Data type box lo ye kind value undalo cheptundi. int whole numbers; float decimals; char one character. Correct type choose cheyyi.',example:'int age = 12;\nfloat height = 1.5;\nchar grade = \'A\';'},
  {topic:'operators',keys:['operator','math','addition','add two','plus','subtract','minus','multiply','times','divide','remainder','modulo'],answer:'C math operators: + add, - subtract, * multiply, / divide, % remainder. int division decimal part ni drop chestundi.',example:'int total = 3 + 2;  // 5\nint left = 7 % 2;    // 1'},
  {topic:'comparison',keys:['compare','equal','==','= vs','greater than','less than','relational'],answer:'== equal-aa check chestundi; != not equal. > bigger, < smaller. Single = value set chestundi; double == compare chestundi.',example:'int score = 80;\nscore >= 50  // true\nscore == 100 // false'},
  {topic:'logic',keys:['&&','||','logical','and operator','or operator','not operator'],answer:'&& means AND: rendu conditions true undali. || means OR: edaina okati true chaalu. ! answer ni reverse chestundi.',example:'age >= 10 && age <= 15'},
  {topic:'constants',keys:['constant','const','fixed value'],answer:'const value ni fixed ga mark chestundi. Set chesaka aa name ki new value assign cheyyakudadhu.',example:'const int DAYS = 7;'},
  {topic:'compiler',keys:['compiler','compile','error','syntax','కంపైలర్'],answer:'Compiler mana C code ni computer run cheyyagalige program ga translate chestundi. Typo or syntax mistake unte line daggara error chupistundi.',example:'Write code → Compile → Fix errors → Run'},
  {topic:'return',keys:['return','return 0','exit status'],answer:'return function nunchi answer pampistundi. main lo return 0 ante program successful-ga finish ayyindi ani computer ki cheptundi.',example:'int main() {\n  printf("Hi");\n  return 0;\n}'},
  {topic:'main',keys:['main','first program','program start','int main'],answer:'main() is the starting point of a C program. Computer main lopala instructions ni order lo run chestundi. { } aa block boundaries.',example:'#include <stdio.h>\nint main() {\n  printf("Hi");\n  return 0;\n}'},
  {topic:'comments',keys:['comment','semicolon',';','statement'],answer:'// tho one-line comment start cheyyachu; computer aa note ni ignore chestundi. Semicolon ; most C instructions end chestundi, sentence full stop laaga.',example:'// say hello\nprintf("Hi!");'},
  {topic:'scope',keys:['scope','local variable','global variable'],answer:'Scope ante variable ekkada use cheyyacho. Function/block lopala create chesina local variable usually akkade use cheyyali. Braces scope chupistayi.',example:'void play() {\n  int score = 0;  // local\n}'},
  {topic:'typedef',keys:['typedef'],answer:'typedef existing C type ki short, friendly nickname create chestundi. Code lo long type name malli-malli raayalsina pani taggutundi.',example:'typedef unsigned int Score;\nScore points = 10;'},
  {topic:'enum',keys:['enum'],answer:'enum related choices ki friendly names istundi, like MON and TUE. C makes each choice a named constant.',example:'enum Day {MON, TUE};\nenum Day today = MON;'},
  {topic:'conversion',keys:['convert','conversion','casting','type cast','type conversion'],answer:'Type conversion value ni vere type laga treat chestundi. (float)5 ante 5 ni decimal type ga use cheyyadam; division result lo decimals preserve avvachu.',example:'int a = 5, b = 2;\nfloat ans = (float)a / b;  // 2.5'},
  {topic:'help',keys:['help','stuck','confused','error','wrong','not working','segmentation fault','infinite loop','అర్థం కావడం లేదు'],answer:'No worries, friend. Error message lo first line and C code line share cheyyi. Spelling, quotes, matching { }, and semicolon okasari check cheddam.'}
];
function chatReply(text){
  const s=text.toLowerCase().trim();
  if(/^(hi|hello|hey|హాయ్|నమస్కారం)[!. ]*$/.test(s))return 'Hi, friend! C lo edi confusing-ga undi? Topic peru or code line pampu; simple example tho cheptha.';
  if(/^(this lesson|this topic|current lesson|ఇది|ఈ పాఠం)[?.! ]*$/.test(s)){const m=modules[currentModule];lastChatTopic='';return `${m.title}: ${m.explain}\nExample: ${m.code.join('\n')}`;}
  if(/^(example|example please|another example|one more example|give (me )?an? example|show (me )?an? example|ఉదాహరణ|ఉదాహరణ చెప్పు)[?.! ]*$/.test(s)&&lastChatTopic){const lesson=botLessons.find(x=>x.topic===lastChatTopic);if(lesson)return `Sure, friend! Here is a small example:\n${lesson.example}`;}
  if(/^(why|how|explain more|more details|ఇంకా వివరంగా)[?.! ]*$/.test(s)&&lastChatTopic){const lesson=botLessons.find(x=>x.topic===lastChatTopic);if(lesson)return `${lesson.answer}\nExample: ${lesson.example}`;}
  const lesson=botLessons.find(item=>item.keys.some(key=>{
    if(/^[%&|=!<>*;()]+$/.test(key))return s.includes(key);
    if(key.length<=3&&/^[a-z0-9_]+$/.test(key))return new RegExp(`(^|[^a-z0-9_])${key.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')}($|[^a-z0-9_])`,'i').test(s);
    return s.includes(key);
  }));
  if(lesson){lastChatTopic=lesson.topic;return `${lesson.answer}\nExample: ${lesson.example}`;}
  if(/what is c|about c|c language|ప్రోగ్రామింగ్/.test(s)){lastChatTopic='main';return 'C is a programming language. Manam clear steps raasthe computer avi follow avtundi. First, a C program starts inside main().\nExample: int main() { return 0; }';}
  return 'I can help with C, friend. Try asking about variables, printf, scanf, if/else, loops, functions, arrays, strings, pointers, structures, or share the code/error you are stuck on.';
}
function addChat(text,who){const el=document.createElement('div');el.className=`chat-message ${who==='user'?'user-message':'bot-message'}`;el.textContent=text;$('#chat-body').appendChild(el);$('#chat-body').scrollTop=$('#chat-body').scrollHeight;return el;}
function sendChat(text){const clean=text.trim();if(!clean)return;addChat(clean,'user');$('#chat-input').value='';const thinking=addChat('Thinking of a simple example…','bot');setTimeout(()=>{const reply=chatReply(clean);if(thinking.isConnected)thinking.textContent=reply;else addChat(reply,'bot');$('#chat-body').scrollTop=$('#chat-body').scrollHeight;},250);}
document.addEventListener('click',e=>{
  const practice=e.target.closest('[data-practice-compiler]');if(practice){practiceFromLesson();return;}
  const nav=e.target.closest('[data-view]');if(nav){goTo(nav.dataset.view);return;}
  const goto=e.target.closest('[data-goto]');if(goto){goTo(goto.dataset.goto);return;}
  const sample=e.target.closest('[data-code-sample]');if(sample){$('#c-code-editor').value=compilerSamples[sample.dataset.codeSample]||compilerSamples.hello;updateLineNumbers();$('#compiler-output').textContent='Sample loaded. Press Compile & run to see what it does.';$('#compiler-status').textContent='Ready to run.';$('#compiler-status').classList.remove('error');$('#compiler-output-panel').classList.remove('has-error');goTo('compiler');return;}
  const module=e.target.closest('[data-module]');if(module){openLesson(Number(module.dataset.module));return;}
  const answer=e.target.closest('[data-challenge]');if(answer){$('#challenge-feedback').textContent=answer.dataset.challenge==='A'?'✓ Exactly! printf shows the words inside the quotes.':'Almost! Look at the words between the quotation marks.';return;}
  const gameModeButton=e.target.closest('[data-game-mode]');if(gameModeButton){gameMode=gameModeButton.dataset.gameMode;gameIndex=0;renderGame();return;}
  const game=e.target.closest('[data-game-option]');if(game){answerGame(Number(game.dataset.gameOption));return;}
  const codeChoice=e.target.closest('[data-code-choice]');if(codeChoice){chooseCodeLine(Number(codeChoice.dataset.codeChoice));return;}
  const bugOption=e.target.closest('[data-bug-option]');if(bugOption){answerBug(Number(bugOption.dataset.bugOption));return;}
  if(e.target.closest('#show-game-hint')){$('#game-hint').hidden=false;$('#game-hint').textContent=gameRounds[gameIndex%gameRounds.length].hint;return;}
  if(e.target.closest('#check-code-order')){checkCodeOrder();return;}
  if(e.target.closest('#reset-code-order')){renderGame();return;}
  const moduleAnswer=e.target.closest('[data-module-answer]');if(moduleAnswer){answerModuleQuiz(Number(moduleAnswer.dataset.moduleAnswer));return;}
  const quiz=e.target.closest('[data-quiz-answer]');if(quiz){answerQuiz(Number(quiz.dataset.quizAnswer));return;}
  const suggestion=e.target.closest('.suggestions button');if(suggestion){sendChat(suggestion.textContent);$('.suggestions').remove();return;}
});
document.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target.matches('.module-card,.lesson-row')){e.preventDefault();openLesson(Number(e.target.dataset.module));}});
$('#c-code-editor').addEventListener('input',updateLineNumbers);
$('#c-code-editor').addEventListener('scroll',()=>{$('#code-line-numbers').scrollTop=$('#c-code-editor').scrollTop;});
$('#c-code-editor').addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&e.key==='Enter'){e.preventDefault();displayCompilerResult();}});
$('#return-to-lesson').addEventListener('click',returnFromCompiler);
$('#start-lesson').addEventListener('click',()=>openLesson(completed.has(0)?Math.min(completed.size,modules.length-1):0));
$('#open-about-course').addEventListener('click',()=>goTo('about'));
$('#run-c-code').addEventListener('click',displayCompilerResult);
$('#clear-compiler-output').addEventListener('click',()=>{$('#compiler-output').textContent='Output cleared. Run your code to see a new result.';$('#compiler-status').textContent='Ready when you are.';$('#compiler-status').classList.remove('error');$('#compiler-output-panel').classList.remove('has-error');});
$('#module-search').addEventListener('input',e=>{moduleSearchTerm=e.target.value.trim().toLowerCase();renderModules();});
$('#reader-back').addEventListener('click',()=>{if(currentSlide>0){currentSlide--;renderLessonSlide();}});
$('#reader-speak').addEventListener('click',speakReaderPage);
$('#reader-next').addEventListener('click',()=>{if(currentSlide<currentSlides.length-1){currentSlide++;renderLessonSlide();}else showModulePractice();});
$('#practice-back-slides').addEventListener('click',()=>{$('#reader-practice').hidden=true;$('#reader-slides').hidden=false;renderLessonSlide();});
$('#practice-previous-example').addEventListener('click',()=>{if(currentPracticeExample>0){currentPracticeExample--;renderModulePractice();}});
$('#practice-next-example').addEventListener('click',()=>{if(currentPracticeExample<currentPracticeExamples.length-1){currentPracticeExample++;renderModulePractice();}});
$('#practice-copy-code').addEventListener('click',async()=>{try{await navigator.clipboard.writeText(currentPracticeExamples[currentPracticeExample].code);$('#practice-copy-code').textContent='Copied!';setTimeout(()=>$('#practice-copy-code').textContent='Copy code',1400);}catch(_){$('#practice-copy-code').textContent='Select code to copy';}});
$('#practice-open-compiler').addEventListener('click',()=>practiceFromLesson(currentPracticeExamples[currentPracticeExample].code));
$('#practice-start-quiz').addEventListener('click',startModuleQuiz);
$('#module-quiz-next').addEventListener('click',()=>{if(moduleQuizIndex<4){moduleQuizIndex++;renderModuleQuestion();}else finishModuleQuiz();});
$('#module-quiz-retry').addEventListener('click',startModuleQuiz);
$('#module-quiz-continue').addEventListener('click',()=>{if(currentModule<modules.length-1)openLesson(currentModule+1);else $('#lesson-modal').close();});
$$('[data-close-modal]').forEach(b=>b.addEventListener('click',()=>$('#lesson-modal').close()));
$('#lesson-modal').addEventListener('click',e=>{if(e.target===$('#lesson-modal'))$('#lesson-modal').close();});
$('#lesson-modal').addEventListener('close',stopReaderSpeech);
$('#next-game').addEventListener('click',()=>{gameIndex++;renderGame();});
$('#quiz-card').addEventListener('click',e=>{if(e.target.closest('#quiz-next')){quizIndex++;renderQuiz();}if(e.target.closest('#quiz-restart'))beginCourseQuiz();});
$('#chat-fab').addEventListener('click',()=>{$('#chat-panel').classList.add('open');$('#chat-panel').setAttribute('aria-hidden','false');setTimeout(()=>$('#chat-input').focus(),30);});
$('#close-chat').addEventListener('click',()=>{$('#chat-panel').classList.remove('open');$('#chat-panel').setAttribute('aria-hidden','true');});
$('#open-help').addEventListener('click',()=>$('#chat-fab').click());$('#chat-form').addEventListener('submit',e=>{e.preventDefault();sendChat($('#chat-input').value);});
function openSignin(){ $('#signin-modal').showModal(); }
$('#open-signin').addEventListener('click',openSignin);$('#top-signin').addEventListener('click',openSignin);
$$('[data-close-signin]').forEach(b=>b.addEventListener('click',()=>$('#signin-modal').close()));
$('#signin-modal').addEventListener('click',e=>{if(e.target===$('#signin-modal'))$('#signin-modal').close();});
function setDate(){const d=new Date();$('#today-date').textContent=d.toLocaleDateString(undefined,{weekday:'short',month:'short',day:'numeric'}).toUpperCase();}
setDate();renderModules();renderProgress();renderGame();updateLineNumbers();
