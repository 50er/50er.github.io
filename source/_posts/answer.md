---
title: "NEUQ-ACMclub 2018暑期编程训练营 结课测试标程"
date: "2018-09-01T07:26:38+08:00"
updated: "2018-09-01T08:07:43.128+08:00"
permalink: "2018/09/01/answer/"
categories: ["学习"]
tags: ["C++", "题解"]
---

NEUQ OJ [contest-1393](http://newoj.acmclub.cn/contests/1393)
由于题目难度较低，本文只提供标程，没有题解，若有不理解可在QQ群提问（798317227）

<!-- more -->

# A.[俱乐部招新](http://newoj.acmclub.cn/problems/2099)

```c++
#include <iostream>

using namespace std;

int main()
{
    cout<<"I am great, and I will never become a pigeon!";
    return 0;
}
```

# B.[在学习中等待](http://newoj.acmclub.cn/problems/2100)

```c++
#include <iostream>

using namespace std;

int main()
{
    int a,b;
    cin>>a>>b;
    cout<<a*b;
    return 0;
}
```

# C.[驾考科目二](http://newoj.acmclub.cn/problems/2101)

```c++
#include <iostream>

using namespace std;

int main()
{
    int s=100;
    for(int i=0;i<5;i++)
    {
        int x;
        cin>>x;
        s-=x;
    }
    if(s>=80)
    {
        cout<<"passed";
    }
    else
    {
        cout<<"failed";
    }
    return 0;
}
```

# D.[决战综合楼之巅](http://newoj.acmclub.cn/problems/2102)

```c++
#include <iostream>

using namespace std;

int main()
{
    string name1,name2;
    int a1,a2,t1,t2;
    cin>>name1>>a1>>t1>>name2>>a2>>t2;
    if(a1>a2)
    {
        cout<<name1;
    }
    else if(a1<a2)
    {
        cout<<name2;
    }
    else
    {
        if(t1<t2)
        {
            cout<<name1;
        }
        else if(t1>t2)
        {
            cout<<name2;
        }
        else
        {
            cout<<"Oops!";
        }
    }
    return 0;
}
```

# E.[军训列队](http://newoj.acmclub.cn/problems/2103)

```c++
#include <iostream>

using namespace std;

int main()
{
    int n,wd,h[10],t=1;
    cin>>n>>wd;
    for(int i=1;i<=n;i++)
    {
        cin>>h[i];
        if(wd>h[i])
        {
            t++;
        }
    }
    cout<<t<<endl;
    for(int i=1;i<t;i++)
    {
        cout<<h[i]<<' ';
    }
    cout<<wd;
    for(int i=t;i<=n;i++)
    {
        cout<<' '<<h[i];
    }
    return 0;
}
```

# F.[课程宣传](http://newoj.acmclub.cn/problems/2104)

```c++
#include <iostream>

using namespace std;

int person(int n)
{
    if(n==0||n==1)
    {
        return n;
    }
    else
    {
        return person(n-1)*2+person(n-2)*3;
    }
}

int main()
{
    int n;
    cin>>n;
    cout<<person(n);
    return 0;
}
```
