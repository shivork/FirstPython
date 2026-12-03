letter = '''dear <|name|>,
 you are selected!
<|date|>'''
print(letter.replace("<|name|>", "shivam").replace("|<date|>", "19september 2007"))


# dear shivam,
# you sre selected!
# 19 september 2007>




letter = '''dear <|name|>,
 you are selected!
<|date|>'''
print(letter.replace("<|name|>", "shivam"))


# dear shivam,
# you sre selected!
# <|date|>


