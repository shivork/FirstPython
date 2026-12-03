file1 = "log.txt"
file2 = "this.txt"

with open(file1) as f :
    f1 = f.read()

with open(file2) as f :
    f2 = f.read()


if f1==f2:
    print("files are identical") 
else:
    print("file is not identical")     

    # agar file1==file2 . to bata dega identical hai or gar nahi hai bata dega ki nahi hai identical 
    # 
    # yaha agar ham LOG.TXT se compaire/ check  karte hai to NON IDENTICAL HAI 
    # or agr yaha SAMPLE.TXT se compire/ check  karte hai to batayega ki nahi hai   