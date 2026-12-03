letter = '''dear<|NAME|>,
greeting from me ABC coding house. i am happy to tell you about your selection
you are selected!
have a great day a head!
thanks and regards,
bill,

date: <|DATE|>
'''

name = input("enter your name\n")
date = input("enter your date\n")

letter = letter.replace("<|NAME|>", name)
letter = letter.replace("<|DATE|>", date)

print(letter)