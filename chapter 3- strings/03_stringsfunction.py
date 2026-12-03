story = "once upon a tinme there was a entrepreneure" \
" name shivamwho is uploded entreperneurship course with notes"
print(story[0:5])

# strings function
print(len(story)) # total chracter of story is 104
print(story.endswith("notes"))   # story notes se khatam horahi hai to TRUE AAYEGA OR AGAR OR KHU8CH LIKHO TO FALSE AAYEGA 
print(story.startswith("once"))

print(story.count("o")) # matalb ham charater ko gin bhi sakte hai isase jaise total O = 6 HAI  ya letter bhi kar sakte hai
print(story.count("shivam"))

# print(story.capitalise())
print(story.find("upon"))  # first occurance that words in thew strings

print(story.replace("shivam", "saloni")) # to yah old words ko new words mw puri tarah se replsce kar deta hai pura likh deta hai 
