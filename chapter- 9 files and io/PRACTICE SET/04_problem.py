words = ["donkey", "mote", "kaddu"]

with open("sample.txt") as f :
    content = f.read()

for word in words:
    content = content.replace(word, "$%@^@$^#")    

with open ("sample.txt","w") as f:
    f.write(content)


 # isame jaha par bhi filwe mai ye wqords likhe hoge to vo words replace ho jayenge edusre words mai kyuki pahle wale 
 # qki pahle wale words ,GALI TYPE ke hai isaliye to unki jagah vo replace ho jayeega jo tumner diya hai
 # jaise ####, *****, @#$%%$%, MATLAB KHUCH BHI JIO TUMHE KARWANA HAI   