let n = 30

let prime=[]
for (let i=0;i<=n;i++){
  prime[i]=1
}

for (let i=2;i<=n;i++){
  if( prime[i]==1){
    for(let j=i*i;j<=n;j+=i){
      prime[j]=0
    }
  }
}

for (let i=2;i<=n;i++){
  if(prime[i]==1){
    console.log(i)
  }
}