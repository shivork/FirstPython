name = input("enter your name: ")
marks = input("enter your marks: ")
phone = input ("enter your phone number: ")

template = "the name of the students is {}, his marks are {}, and phne number is {}"

output = template.format(name, marks, phone )
print(output) 