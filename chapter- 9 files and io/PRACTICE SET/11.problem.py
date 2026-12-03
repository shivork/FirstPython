import os 
oldname = "sample2.txt"

newname = "renamed_by_python.txt"
with open (oldname) as f:
    Content = f.read()

with open(newname,"w") as f:
    f.write(Content)

os.remove(oldname)



# matlab yah hai ki agar old file deleate karni ho
#or new file add karni ho to isase kar sakte hai 
# yah hamne os module khola or or fir os mudule se remove hoga 
