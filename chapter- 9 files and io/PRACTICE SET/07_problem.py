content= True
i = 1
with open("log.txt") as f:
    while content:
       content = f.readline()
       if 'python' in content.lower():
           print(content)
           print("yes python is present in line number",{i}) # ya ENTER lagakar ham ye bhi likh sakte hai print(i)
           i += 1 




# line ka pata lagane mai ki kis line mai words jo aapne search kiya hai or hai ya nahi 
# dono bataiye jaisde yaha par
#  OUTPUT: yes python is present in line nubmer {2}
        # yes python is present in line nubmer {3}

# jitani lino mai python/ words hoga sab show ho jayegi MATLAB dectect ho jayegi 

