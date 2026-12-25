var Nt={tropic:{n:"\uC5F4\uB300",color:"#1f9d57",dark:"#0d5a33",w:["heat","rain"],line:"\uC77C \uB144 \uB0B4\uB0B4 \uB365\uACE0 \uBE44\uAC00 \uB9CE\uC774 \uC640\uC694.",style:"\uC2DD\uBB3C\uC744 \uB298\uB9AC\uACE0 \uB5BC \uC9C0\uC5B4 \uBAB0\uC544\uBD99\uC5EC\uC694",where:"\uC801\uB3C4 \uBD80\uADFC",power:{n:"\uC465\uC465 \uC790\uB77C\uB294 \uC232",ops:[["summon","sprout",1],["heal",2,"me"]]}},arid:{n:"\uAC74\uC870",color:"#e39a2d",dark:"#8a5411",w:["heat","dry"],line:"\uBE44\uAC00 \uAC70\uC758 \uC624\uC9C0 \uC54A\uC544 \uBA54\uB9D0\uB77C\uC694.",style:"\uC228\uC5B4 \uC788\uB2E4\uAC00 \uBE60\uB974\uAC8C \uB2EC\uB824\uB4E4\uC5B4\uC694",where:"\uC0AC\uB9C9\uACFC \uADF8 \uB458\uB808 \uCD08\uC6D0",power:{n:"\uC624\uC544\uC2DC\uC2A4",ops:[["heal",3,"me"]]}},temperate:{n:"\uC628\uB300",color:"#e0658f",dark:"#8c2f52",w:[],line:"\uC0AC\uACC4\uC808\uC774 \uB69C\uB837\uD558\uACE0 \uB530\uB73B\uD574\uC694.",style:"\uACC4\uC808\uB9C8\uB2E4 \uB2E4\uB978 \uD798\uC73C\uB85C \uACE0\uB974\uAC8C \uC2F8\uC6CC\uC694",where:"\uC911\uC704\uB3C4 \uC9C0\uC5ED",power:{n:"\uC0AC\uACC4\uC808",season:!0,ops:[]}},taiga:{n:"\uB0C9\uB300",color:"#2f7f78",dark:"#164844",w:["cold"],line:"\uACA8\uC6B8\uC774 \uAE38\uACE0 \uBAB9\uC2DC \uCD94\uC6CC\uC694. \uBC14\uB298\uC78E\uB098\uBB34 \uC232\uC774 \uB113\uC5B4\uC694.",style:"\uD070 \uB3D9\uBB3C\uACFC \uB4E0\uB4E0\uD55C \uBC29\uC5B4\uB85C \uBC84\uD168\uC694",where:"\uBD81\uBC18\uAD6C \uACE0\uC704\uB3C4 \uC9C0\uC5ED",power:{n:"\uD1B5\uB098\uBB34 \uC313\uAE30",ops:[["armor",3]]}},polar:{n:"\uD55C\uB300",color:"#4a9fd8",dark:"#1f5583",w:["cold"],line:"\uC77C \uB144 \uB0B4\uB0B4 \uC5BC\uC74C\uACFC \uB208\uC774 \uB9CE\uC544\uC694.",style:"\uC0C1\uB300\uB97C \uB208\uC5D0 \uAC00\uB450\uC5B4 \uBC1C\uC744 \uBB36\uC5B4\uC694",where:"\uB0A8\uADF9\uACFC \uBD81\uADF9 \uB458\uB808",power:{n:"\uB208 \uC313\uAE30",ops:[["freeze","randFoe"]]}},alpine:{n:"\uACE0\uC0B0",color:"#8a5cc2",dark:"#4b2b78",w:["cold"],line:"\uB192\uC740 \uC0B0\uC9C0\uC608\uC694. \uC801\uB3C4 \uBD80\uADFC\uC5D0\uC11C\uB3C4 \uBD04\uCC98\uB7FC \uC11C\uB298\uD574\uC694.",style:"\uB3D9\uBB3C\uC744 \uD2BC\uD2BC\uD558\uAC8C \uD0A4\uC6CC\uC694",where:"\uC548\uB370\uC2A4\xB7\uD788\uB9D0\uB77C\uC57C \uAC19\uC740 \uB192\uC740 \uC0B0\uC9C0",power:{n:"\uB9D1\uC740 \uC0B0 \uACF5\uAE30",ops:[["buff",0,2,"ally"]]}}},Us=[{n:"\uBD04",ops:[["heal",3,"me"]]},{n:"\uC5EC\uB984",ops:[["dmg",1,"randFoe"]]},{n:"\uAC00\uC744",ops:[["draw",1]]},{n:"\uACA8\uC6B8",ops:[["armor",3]]}],Fs={n:"\uC5B4\uB514\uC11C\uB098",color:"#6d7f8a",dark:"#38454d"},ct=(i,t,e,n,s,r,a,o)=>({id:i,n:t,t:"animal",cost:e,a:n,h:s,size:r,eats:a?a.split(" "):[],...o}),Ie=(i,t,e,n,s)=>({id:i,n:t,t:"plant",cost:e,a:0,h:n,size:1,eats:[],...s}),sn=(i,t,e,n,s,r)=>({id:i,n:t,t:"cloth",cost:e,armor:n,res:s.split(" "),...r}),Rn=(i,t,e,n,s)=>({id:i,n:t,t:"house",cost:e,res:n.split(" "),...s}),ee=(i,t,e,n,s,r)=>({id:i,n:t,t:e,cost:n,play:s,...r}),nt=i=>({res:i.split(" ")}),Jt=i=>({kw:i.split(" ")}),oi={};oi.tropic=[ct("leafant","\uC78E\uAFBC\uAC1C\uBBF8",1,1,2,1,"",{...nt("heat rain"),bug:1,play:[["summon","leafant",1]],r:"\uC911\uC559\xB7\uB0A8\uC544\uBA54\uB9AC\uCE74",f:"\uC78E\uC744 \uC798\uB77C \uB545\uC18D \uC9D1\uC73C\uB85C \uB098\uB978 \uB4A4, \uADF8 \uC78E\uC5D0 \uBC84\uC12F \uAC19\uC740 \uACF0\uD321\uC774\uB97C \uAE38\uB7EC \uBA39\uC5B4\uC694."}),ct("leafbug","\uB098\uBB47\uC78E\uBC8C\uB808",1,1,2,1,"plant",{...nt("heat rain"),...Jt("hide"),bug:1,r:"\uB3D9\uB0A8\uC544\uC2DC\uC544",f:"\uBAB8\uC774 \uB098\uBB47\uC78E\uACFC \uB611\uAC19\uC774 \uC0DD\uACA8\uC11C \uCC9C\uC801\uC758 \uB208\uC744 \uD53C\uD574\uC694."}),ct("dartfrog","\uB3C5\uD654\uC0B4\uAC1C\uAD6C\uB9AC",2,1,2,1,"bug",{...nt("heat rain"),...Jt("poison"),r:"\uC911\uC559\xB7\uB0A8\uC544\uBA54\uB9AC\uCE74",f:"\uD654\uB824\uD55C \uBAB8 \uC0C9\uAE54\uB85C \u201C\uB098\uB294 \uB3C5\uC774 \uC788\uC5B4!\u201D \uD558\uACE0 \uC54C\uB824\uC694."}),ct("piranha","\uD53C\uB77C\uB0D0",2,3,2,1,"fish",{...nt("heat rain"),fish:1,r:"\uC544\uB9C8\uC874\uAC15",f:"\uC774\uBE68\uC774 \uB0A0\uCE74\uB86D\uC9C0\uB9CC \uAC81\uC774 \uB9CE\uC544\uC11C \uC5EC\uB7FF\uC774 \uBAA8\uC5EC \uB2E4\uB140\uC694."}),ct("toucan","\uC655\uBD80\uB9AC\uC0C8",2,3,3,1,"plant bug",{...nt("heat rain"),play:[["heal",3,"me"]],r:"\uB0A8\uC544\uBA54\uB9AC\uCE74",f:"\uD22C\uCE78\uC774\uB77C\uACE0\uB3C4 \uD574\uC694. \uCEE4\uB2E4\uB780 \uBD80\uB9AC\uB85C \uBAB8\uC18D \uC5F4\uC744 \uB0B4\uBCF4\uB0B4\uC11C \uB354\uC704\uB97C \uC2DD\uD600\uC694."}),ct("sloth","\uB098\uBB34\uB298\uBCF4",3,1,6,2,"plant",{...nt("heat rain"),...Jt("hide"),r:"\uC911\uC559\xB7\uB0A8\uC544\uBA54\uB9AC\uCE74",f:"\uC544\uC8FC \uB290\uB9AC\uAC8C \uC6C0\uC9C1\uC5EC\uC694. \uD138\uC5D0 \uCD08\uB85D\uC0C9 \uC870\uB958\uAC00 \uC790\uB77C \uC232\uC5D0\uC11C \uB208\uC5D0 \uC798 \uB744\uC9C0 \uC54A\uC544\uC694."}),ct("orangutan","\uC624\uB791\uC6B0\uD0C4",4,4,5,3,"plant",{...nt("heat rain"),play:[["summon","sprout",1]],r:"\uBCF4\uB974\uB124\uC624\uC12C\xB7\uC218\uB9C8\uD2B8\uB77C\uC12C",f:"\uC5F4\uB9E4\uB97C \uBA39\uACE0 \uC528\uC557\uC744 \uBA40\uB9AC \uD37C\uB728\uB824\uC11C \uC232\uC774 \uC790\uB77C\uAC8C \uB3C4\uC640\uC694."}),ct("giraffe","\uAE30\uB9B0",5,4,7,4,"plant",{...nt("heat"),play:[["draw",1,"plant"]],r:"\uC544\uD504\uB9AC\uCE74 \uC5F4\uB300 \uCD08\uC6D0",f:"\uAE34 \uBAA9\uACFC \uD600\uB85C \uB2E4\uB978 \uB3D9\uBB3C\uC774 \uB2FF\uC9C0 \uBABB\uD558\uB294 \uB192\uC740 \uAC00\uC9C0\uC758 \uC78E\uC744 \uBA39\uC5B4\uC694."}),ct("jaguar","\uC7AC\uADDC\uC5B4",5,5,5,3,"meat fish",{...nt("heat rain"),eat:[["buff",1,1,"self"]],r:"\uC911\uC559\xB7\uB0A8\uC544\uBA54\uB9AC\uCE74",f:"\uD5E4\uC5C4\uC744 \uC798 \uCE58\uACE0 \uBB34\uB294 \uD798\uC774 \uC544\uC8FC \uC138\uC694. \uBB3C\uAC00\uC5D0\uC11C \uC0AC\uB0E5\uD558\uAE30\uB3C4 \uD574\uC694."}),ct("lion","\uC0AC\uC790",6,6,6,3,"meat",{...nt("heat"),play:[["buff",1,0,"animals"]],r:"\uC544\uD504\uB9AC\uCE74 \uC5F4\uB300 \uCD08\uC6D0",f:"\uAC00\uC871\uB07C\uB9AC \uBB34\uB9AC\uB97C \uC774\uB8E8\uC5B4 \uC0B4\uBA74\uC11C \uD568\uAED8 \uC0AC\uB0E5\uD574\uC694."}),ct("elephant","\uC544\uD504\uB9AC\uCE74\uCF54\uB07C\uB9AC",8,7,9,4,"plant",{...nt("heat"),...Jt("guard"),r:"\uC544\uD504\uB9AC\uCE74 \uC5F4\uB300 \uCD08\uC6D0",f:"\uCEE4\uB2E4\uB780 \uADC0\uB97C \uD384\uB7ED\uC5EC \uB354\uC704\uB97C \uC2DD\uD600\uC694. \uB545 \uC704\uC5D0 \uC0AC\uB294 \uB3D9\uBB3C \uAC00\uC6B4\uB370 \uAC00\uC7A5 \uCEE4\uC694."}),Ie("cacao","\uCE74\uCE74\uC624\uB098\uBB34",2,4,{...nt("heat rain"),end:[["buff",1,0,"randAnimal"]],r:"\uCF54\uD2B8\uB514\uBD80\uC544\uB974\xB7\uAC00\uB098",f:"\uC5F4\uB9E4\uAC00 \uB098\uBB34\uC904\uAE30\uC5D0 \uBC14\uB85C \uB2EC\uB824\uC694. \uC528\uC557\uC73C\uB85C \uCD08\uCF5C\uB9BF\uC744 \uB9CC\uB4E4\uC5B4\uC694."}),Ie("banana","\uBC14\uB098\uB098",3,4,{...nt("heat rain"),turn:[["heal",2,"me"]],r:"\uC778\uB3C4\xB7\uC5D0\uCF70\uB3C4\uB974\xB7\uD544\uB9AC\uD540",f:"\uB098\uBB34\uCC98\uB7FC \uBCF4\uC774\uC9C0\uB9CC \uC0AC\uC2E4\uC740 \uD0A4\uAC00 \uC544\uC8FC \uD070 \uD480\uC774\uC5D0\uC694."}),Ie("rafflesia","\uB77C\uD50C\uB808\uC2DC\uC544",3,8,{big:1,...nt("heat rain"),...Jt("guard"),r:"\uC778\uB3C4\uB124\uC2DC\uC544\xB7\uB9D0\uB808\uC774\uC2DC\uC544",f:"\uC138\uACC4\uC5D0\uC11C \uAC00\uC7A5 \uD070 \uAF43\uC774\uC5D0\uC694. \uACE0\uAE30 \uC369\uB294 \uB0C4\uC0C8\uB85C \uD30C\uB9AC\uB97C \uBD88\uB7EC \uAF43\uAC00\uB8E8\uB97C \uC62E\uACA8\uC694."}),sn("sarong","\uC0AC\uB871",2,2,"heat",{play:[["draw",1]],r:"\uC778\uB3C4\uB124\uC2DC\uC544\xB7\uB9D0\uB808\uC774\uC2DC\uC544",f:"\uB113\uC740 \uCC9C\uC744 \uD5C8\uB9AC\uC5D0 \uB458\uB7EC \uC785\uC5B4\uC694. \uBC14\uB78C\uC774 \uC798 \uD1B5\uD574\uC11C \uB365\uACE0 \uC2B5\uD55C \uB0A0\uC5D0\uB3C4 \uC2DC\uC6D0\uD574\uC694."}),sn("aodai","\uC544\uC624\uC790\uC774\uC640 \uB17C\uB77C",3,4,"heat rain",{r:"\uBCA0\uD2B8\uB0A8",f:"\uC587\uC740 \uCC9C\uC73C\uB85C \uB9CC\uB4E0 \uAE34 \uC637\uC774 \uC544\uC624\uC790\uC774, \uACE0\uAE54 \uBAA8\uC591 \uBAA8\uC790\uAC00 \uB17C\uB77C\uC608\uC694. \uB17C\uB77C\uB294 \uB728\uAC70\uC6B4 \uD587\uBCD5\uACFC \uBE44\uB97C \uB9C9\uC544 \uC918\uC694."}),Rn("stilt","\uACE0\uC0C1 \uAC00\uC625",4,"heat rain",{turn:[["buff",0,1,"rand"]],r:"\uB3D9\uB0A8\uC544\uC2DC\uC544",f:"\uBC14\uB2E5\uC744 \uB545\uC5D0\uC11C \uB192\uC774 \uB744\uC6CC \uC9C0\uC740 \uC9D1\uC774\uC5D0\uC694. \uB545\uC758 \uC5F4\uAE30\uC640 \uC2B5\uAE30, \uBC8C\uB808\uB97C \uD53C\uD560 \uC218 \uC788\uC5B4\uC694."}),Rn("waterhouse","\uC218\uC0C1 \uAC00\uC625",3,"rain",{turn:[["heal",1,"me"]],r:"\uCE84\uBCF4\uB514\uC544\xB7\uBE0C\uB8E8\uB098\uC774",f:"\uBB3C \uC704\uC5D0 \uAE30\uB465\uC744 \uC138\uC6B0\uAC70\uB098 \uB744\uC6CC\uC11C \uC9C0\uC740 \uC9D1\uC774\uC5D0\uC694. \uBB3C\uACE0\uAE30\uB97C \uC7A1\uAC70\uB098 \uBC30\uB85C \uB2E4\uB2C8\uAE30 \uD3B8\uD574\uC694."}),ee("nasigoreng","\uB098\uC2DC\uACE0\uB81D","food",2,[["heal",5,"any"]],{r:"\uC778\uB3C4\uB124\uC2DC\uC544",f:"\uD5A5\uC2E0\uB8CC\uB97C \uB123\uACE0 \uAE30\uB984\uC5D0 \uBCF6\uC740 \uBC25\uC774\uC5D0\uC694. \uB354\uC6B4 \uACF3\uC5D0\uC11C\uB294 \uC74C\uC2DD\uC774 \uC27D\uAC8C \uC0C1\uD574\uC11C \uBCF6\uAC70\uB098 \uD5A5\uC2E0\uB8CC\uB97C \uB9CE\uC774 \uB123\uC5B4\uC694."}),ee("cassava","\uCE74\uC0AC\uBC14","food",1,[["buff",1,2,"ally"]],{r:"\uC544\uD504\uB9AC\uCE74\xB7\uB0A8\uC544\uBA54\uB9AC\uCE74",f:"\uBFCC\uB9AC\uB97C \uBA39\uB294 \uC791\uBB3C\uC774\uC5D0\uC694. \uC232\uC744 \uD0DC\uC6CC \uB9CC\uB4E0 \uBC2D\uC5D0\uC11C \uC58C\uACFC \uD568\uAED8 \uB9CE\uC774 \uAE38\uB7EC \uC654\uC5B4\uC694."}),ee("carnival","\uB9AC\uC6B0 \uCE74\uB2C8\uBC1C","life",5,[["buff",2,1,"allies"]],{r:"\uBE0C\uB77C\uC9C8",f:"\uD654\uB824\uD55C \uC637\uC744 \uC785\uACE0 \uC0BC\uBC14 \uCDA4\uC744 \uCD94\uBA70 \uD589\uC9C4\uD558\uB294 \uD070 \uCD95\uC81C\uC608\uC694. \uB0A8\uBC18\uAD6C\uB77C\uC11C \uC5EC\uB984\uC778 2~3\uC6D4 \uBB34\uB835\uC5D0 \uC5F4\uB824\uC694."}),ee("squall","\uC2A4\uCF5C","nature",3,[["weather","rain"],["dmg",1,"foes"],["heal",2,"me"]],{r:"\uC5F4\uB300 \uC9C0\uC5ED",f:"\uD55C\uB0AE\uC5D0 \uB728\uAC70\uC6CC\uC9C4 \uACF5\uAE30\uAC00 \uD558\uB298\uB85C \uC62C\uB77C\uAC00 \uAD6C\uB984\uC774 \uB418\uBA74\uC11C \uC138\uCC28\uAC8C \uC3DF\uC544\uC9C0\uB294 \uC18C\uB098\uAE30\uC608\uC694."})];oi.arid=[ct("kangaroorat","\uCEA5\uAC70\uB8E8\uC950",1,2,1,1,"plant",{...nt("heat dry"),r:"\uBD81\uC544\uBA54\uB9AC\uCE74 \uC0AC\uB9C9",f:"\uBB3C\uC744 \uAC70\uC758 \uB9C8\uC2DC\uC9C0 \uC54A\uC544\uC694. \uBA39\uC740 \uC528\uC557\uC5D0\uC11C \uBAB8\uC5D0 \uD544\uC694\uD55C \uBB3C\uC744 \uC5BB\uC5B4\uC694."}),ct("scorpion","\uC0AC\uB9C9\uC804\uAC08",2,1,2,1,"bug",{...nt("heat dry"),...Jt("poison"),bug:1,r:"\uBD81\uC544\uD504\uB9AC\uCE74\xB7\uC11C\uC544\uC2DC\uC544",f:"\uB0AE\uC5D0\uB294 \uB3CC \uBC11\uC774\uB098 \uAD74\uC18D\uC5D0\uC11C \uB354\uC704\uB97C \uD53C\uD558\uACE0 \uBC24\uC5D0 \uB098\uC640 \uC0AC\uB0E5\uD574\uC694."}),ct("fennec","\uC0AC\uB9C9\uC5EC\uC6B0",2,2,2,1,"bug plant",{...nt("heat dry"),...Jt("hide"),r:"\uC0AC\uD558\uB77C \uC0AC\uB9C9",f:"\uCEE4\uB2E4\uB780 \uADC0\uB85C \uBAB8\uC758 \uC5F4\uC744 \uB0B4\uBCF4\uB0B4\uC694. \uBC1C\uBC14\uB2E5\uC5D0 \uD138\uC774 \uC788\uC5B4 \uB728\uAC70\uC6B4 \uBAA8\uB798\uB97C \uAC78\uC744 \uC218 \uC788\uC5B4\uC694."}),ct("meerkat","\uBBF8\uC5B4\uCEA3",2,1,4,1,"bug",{...nt("heat dry"),...Jt("guard"),r:"\uB0A8\uC544\uD504\uB9AC\uCE74",f:"\uB3CC\uC544\uAC00\uBA70 \uB450 \uBC1C\uB85C \uC11C\uC11C \uB9DD\uC744 \uBD10\uC694. \uB208 \uB458\uB808\uC758 \uAC80\uC740 \uD138\uC774 \uD587\uBE5B\uC758 \uB208\uBD80\uC2EC\uC744 \uC904\uC5EC \uC918\uC694."}),ct("locust","\uC0AC\uB9C9\uBA54\uB69C\uAE30 \uB5BC",3,1,2,1,"plant",{...nt("heat dry"),bug:1,play:[["summon","locust",2]],r:"\uC544\uD504\uB9AC\uCE74\xB7\uC11C\uC544\uC2DC\uC544",f:"\uBE44\uAC00 \uC628 \uB4A4 \uC218\uAC00 \uBD88\uC5B4\uB098\uBA74 \uB5BC\uB97C \uC9C0\uC5B4 \uB0A0\uC544\uB2E4\uB2C8\uBA70 \uB18D\uC791\uBB3C\uC744 \uBA39\uC5B4 \uCE58\uC6CC\uC694."}),ct("sidewinder","\uC0AC\uC774\uB4DC\uC640\uC778\uB354",3,3,1,2,"meat",{...nt("heat dry"),...Jt("rush"),r:"\uBD81\uC544\uBA54\uB9AC\uCE74 \uC0AC\uB9C9",f:"\uC0AC\uB9C9\uC5D0 \uC0AC\uB294 \uBC29\uC6B8\uBC40\uC774\uC5D0\uC694. \uC606\uC73C\uB85C \uBBF8\uB044\uB7EC\uC9C0\uB4EF \uC6C0\uC9C1\uC5EC\uC11C \uB728\uAC70\uC6B4 \uBAA8\uB798\uC5D0 \uBAB8\uC774 \uC870\uAE08\uB9CC \uB2FF\uC544\uC694."}),ct("thornydevil","\uAC00\uC2DC\uB3C4\uB9C8\uBC40",3,2,5,1,"bug",{...nt("heat dry"),...Jt("thorn"),r:"\uC624\uC2A4\uD2B8\uB808\uC77C\uB9AC\uC544",f:"\uD53C\uBD80\uC5D0 \uB09C \uAC00\uB290\uB2E4\uB780 \uD648\uC73C\uB85C \uC774\uC2AC\uACFC \uBB3C\uAE30\uB97C \uC785\uAE4C\uC9C0 \uB04C\uC5B4\uC640 \uB9C8\uC154\uC694."}),ct("cheetah","\uCE58\uD0C0",4,6,3,3,"meat",{...nt("heat dry"),...Jt("rush"),r:"\uC544\uD504\uB9AC\uCE74 \uAC74\uC870\uD55C \uCD08\uC6D0",f:"\uB545 \uC704\uC5D0\uC11C \uAC00\uC7A5 \uBE60\uB978 \uB3D9\uBB3C\uC774\uC5D0\uC694. \uD558\uC9C0\uB9CC \uC624\uB798 \uB2EC\uB9AC\uC9C0\uB294 \uBABB\uD574\uC694."}),ct("ostrich","\uD0C0\uC870",4,5,5,3,"plant",{...nt("heat dry"),r:"\uC544\uD504\uB9AC\uCE74 \uAC74\uC870\uD55C \uCD08\uC6D0",f:"\uB0A0\uC9C0 \uBABB\uD558\uB294 \uB300\uC2E0 \uAE34 \uB2E4\uB9AC\uB85C \uD55C \uC2DC\uAC04\uC5D0 70km\uCBE4 \uB418\uB294 \uBE60\uB974\uAE30\uB85C \uB2EC\uB824\uC694."}),ct("oryx","\uC544\uB77C\uBE44\uC544\uC624\uB9AD\uC2A4",5,4,7,3,"plant",{...nt("heat dry"),...Jt("guard"),r:"\uC544\uB77C\uBE44\uC544\uBC18\uB3C4",f:"\uD558\uC580 \uD138\uC774 \uB728\uAC70\uC6B4 \uD587\uBE5B\uC744 \uBC18\uC0AC\uD574\uC694. \uBA40\uB9AC\uC11C \uB0B4\uB9B0 \uBE44\uB97C \uCC3E\uC544 \uC774\uB3D9\uD574\uC694."}),ct("camel","\uB099\uD0C0",5,4,6,3,"plant",{...nt("heat dry"),play:[["draw",1]],r:"\uBD81\uC544\uD504\uB9AC\uCE74\xB7\uC11C\uC544\uC2DC\uC544",f:"\uD639\uC5D0\uB294 \uBB3C\uC774 \uC544\uB2C8\uB77C \uC9C0\uBC29\uC774 \uB4E4\uC5B4 \uC788\uC5B4\uC694. \uAE34 \uC18D\uB208\uC379\uACFC \uB2EB\uD788\uB294 \uCF67\uAD6C\uBA4D\uC73C\uB85C \uBAA8\uB798\uBC14\uB78C\uC744 \uB9C9\uC544\uC694."}),Ie("cactus","\uC0AC\uC640\uB85C \uC120\uC778\uC7A5",3,7,{big:1,...nt("heat dry"),...Jt("guard thorn"),r:"\uBBF8\uAD6D\xB7\uBA55\uC2DC\uCF54",f:"\uC78E\uC774 \uAC00\uC2DC\uB85C \uBCC0\uD574 \uBB3C\uC744 \uB35C \uBE7C\uC557\uACA8\uC694. \uAD75\uC740 \uC904\uAE30\uC5D0 \uBB3C\uC744 \uC800\uC7A5\uD574\uC694."}),Ie("datepalm","\uB300\uCD94\uC57C\uC790",3,4,{big:1,...nt("heat dry"),turn:[["heal",3,"me"]],r:"\uBD81\uC544\uD504\uB9AC\uCE74\xB7\uC11C\uC544\uC2DC\uC544",f:"\uBB3C\uC744 \uC5BB\uC744 \uC218 \uC788\uB294 \uC624\uC544\uC2DC\uC2A4 \uB458\uB808\uC5D0\uC11C \uAE38\uB7EC\uC694. \uB2EC\uCF64\uD55C \uC5F4\uB9E4\uB294 \uB9D0\uB824\uC11C \uC624\uB798 \uB450\uACE0 \uBA39\uC5B4\uC694."}),Ie("baobab","\uBC14\uC624\uBC25\uB098\uBB34",4,7,{big:1,...nt("heat dry"),turn:[["armor",1]],r:"\uC544\uD504\uB9AC\uCE74\xB7\uB9C8\uB2E4\uAC00\uC2A4\uCE74\uB974",f:"\uC6B0\uAE30\uC5D0 \uAD75\uC740 \uC904\uAE30 \uC18D\uC5D0 \uBB3C\uC744 \uBAA8\uC544 \uB450\uC5C8\uB2E4\uAC00 \uBE44\uAC00 \uC548 \uC624\uB294 \uAC74\uAE30\uB97C \uBC84\uD168\uC694."}),sn("thobe","\uD1A0\uBE0C\uC640 \uCF00\uD53C\uC57C",3,5,"heat dry",{r:"\uC0AC\uC6B0\uB514\uC544\uB77C\uBE44\uC544\xB7\uC694\uB974\uB2E8",f:"\uC628\uBAB8\uC744 \uAC10\uC2F8\uB294 \uD5D0\uB801\uD55C \uC637\uACFC \uBA38\uB9AC\uC5D0 \uC4F0\uB294 \uCC9C\uC774\uC5D0\uC694. \uAC15\uD55C \uD587\uBCD5\uACFC \uBAA8\uB798\uBC14\uB78C\uC744 \uB9C9\uACE0 \uBC14\uB78C\uC740 \uC798 \uD1B5\uD574\uC694."}),sn("tagelmust","\uD22C\uC544\uB808\uADF8 \uB450\uAC74",2,2,"heat dry",{play:[["draw",1]],r:"\uC0AC\uD558\uB77C \uC0AC\uB9C9",f:"\uAE34 \uCC9C\uC744 \uBA38\uB9AC\uC640 \uC5BC\uAD74\uC5D0 \uAC10\uC544 \uBAA8\uB798\uBC14\uB78C\uC744 \uB9C9\uC544\uC694. \uCABD\uBE5B\uC73C\uB85C \uBB3C\uB4E4\uC778 \uCC9C\uC774 \uC720\uBA85\uD574\uC694."}),Rn("mudhouse","\uD759\uC9D1",3,"heat dry",{turn:[["heal",2,"me"]],r:"\uBD81\uC544\uD504\uB9AC\uCE74\xB7\uC11C\uC544\uC2DC\uC544",f:"\uB098\uBB34\uAC00 \uC801\uC5B4\uC11C \uD759\uBCBD\uB3CC\uB85C \uC9C0\uC5B4\uC694. \uBCBD\uC774 \uB450\uAECD\uACE0 \uCC3D\uC774 \uC791\uC544 \uD55C\uB0AE\uC758 \uC5F4\uAE30\uAC00 \uC798 \uB4E4\uC5B4\uC624\uC9C0 \uC54A\uC544\uC694."}),Rn("ger","\uAC8C\uB974",4,"cold dry",{play:[["draw",1]],turn:[["buff",1,0,"randAnimal"]],r:"\uBABD\uACE8 \uCD08\uC6D0",f:"\uB098\uBB34 \uBF08\uB300\uC5D0 \uC591\uD138 \uCC9C\uC744 \uB36E\uC740 \uC9D1\uC774\uC5D0\uC694. \uAC00\uCD95\uC744 \uBAB0\uACE0 \uD480\uC744 \uCC3E\uC544 \uC62E\uACA8 \uB2E4\uB2C8\uAE30 \uC88B\uAC8C \uC27D\uAC8C \uC9D3\uACE0 \uAC70\uB46C\uC694."}),ee("kebab","\uCF00\uBC25","food",2,[["buff",3,2,"ally"]],{r:"\uD280\uB974\uD0A4\uC608",f:"\uACE0\uAE30\uB97C \uC791\uAC8C \uC370\uAC70\uB098 \uC587\uAC8C \uC800\uBA70 \uAD6C\uC6B4 \uC74C\uC2DD\uC774\uC5D0\uC694. \uB554\uAC10\uC774 \uADC0\uD55C \uACF3\uC5D0\uC11C\uB294 \uC791\uAC8C \uC36C \uACE0\uAE30\uAC00 \uBE68\uB9AC \uC775\uC5B4 \uC88B\uC558\uC5B4\uC694."}),ee("couscous","\uCFE0\uC2A4\uCFE0\uC2A4","food",1,[["heal",4,"any"]],{r:"\uBAA8\uB85C\uCF54\xB7\uC54C\uC81C\uB9AC\xB7\uD280\uB2C8\uC9C0",f:"\uBC00\uAC00\uB8E8\uB97C \uC881\uC300\uCC98\uB7FC \uC791\uAC8C \uBB49\uCCD0 \uCC10 \uC74C\uC2DD\uC774\uC5D0\uC694. \uBC00\uC740 \uBCBC\uBCF4\uB2E4 \uBB3C\uC774 \uC801\uC740 \uACF3\uC5D0\uC11C\uB3C4 \uC798 \uC790\uB77C\uC694."}),ee("caravan","\uB300\uC0C1 \uBB34\uC5ED","life",4,[["draw",2],["armor",2]],{r:"\uC0AC\uD558\uB77C \uC0AC\uB9C9",f:"\uB099\uD0C0\uC5D0 \uC18C\uAE08\uACFC \uAE08 \uAC19\uC740 \uBB3C\uAC74\uC744 \uC2E3\uACE0 \uC904\uC9C0\uC5B4 \uC0AC\uB9C9\uC744 \uAC74\uB108\uBA70 \uC7A5\uC0AC\uD588\uC5B4\uC694."}),ee("sandstorm","\uBAA8\uB798 \uD3ED\uD48D","nature",3,[["weather","dry"],["dmg",1,"foes"]],{r:"\uC0AC\uB9C9 \uC9C0\uC5ED",f:"\uC2DD\uBB3C\uC774 \uC801\uC5B4 \uB545\uC774 \uB4DC\uB7EC\uB09C \uACF3\uC5D0\uC11C \uC13C \uBC14\uB78C\uC774 \uBD88\uBA74 \uBAA8\uB798\uC640 \uBA3C\uC9C0\uAC00 \uBCBD\uCC98\uB7FC \uBAB0\uB824\uC640\uC694."})];oi.temperate=[ct("honeybee","\uAFC0\uBC8C",1,1,1,1,"",{...nt("heat"),bug:1,play:[["buff",0,2,"plants"],["if","plant",[["draw",1]]]],r:"\uC628\uB300 \uC9C0\uC5ED \uACF3\uACF3",f:"\uAF43\uC744 \uC62E\uACA8 \uB2E4\uB2C8\uBA70 \uAF43\uAC00\uB8E8\uBC1B\uC774\uB97C \uB3C4\uC640\uC694. \uC6B0\uB9AC\uAC00 \uBA39\uB294 \uB9CE\uC740 \uC5F4\uB9E4\uAC00 \uBC8C \uB355\uBD84\uC5D0 \uC5F4\uB824\uC694."}),ct("squirrel","\uCCAD\uC124\uBAA8",1,2,3,1,"plant",{r:"\uD55C\uAD6D\xB7\uC720\uB7FD",f:"\uAC00\uC744\uC5D0 \uB3C4\uD1A0\uB9AC\uC640 \uC7A3\uC744 \uB545\uC5D0 \uC228\uACA8 \uB450\uACE0 \uACA8\uC6B8\uC5D0 \uCC3E\uC544 \uBA39\uC5B4\uC694. \uC78A\uC5B4\uBC84\uB9B0 \uC528\uC557\uC740 \uB098\uBB34\uB85C \uC790\uB77C\uC694."}),ct("swallow","\uC81C\uBE44",2,2,1,1,"bug",{...Jt("rush"),play:[["draw",1]],r:"\uD55C\uAD6D\uACFC \uB3D9\uB0A8\uC544\uC2DC\uC544",f:"\uBD04\uC5D0 \uC6B0\uB9AC\uB098\uB77C\uB85C \uC640\uC11C \uC0C8\uB07C\uB97C \uAE30\uB974\uACE0, \uAC00\uC744\uC774\uBA74 \uB530\uB73B\uD55C \uB0A8\uCABD\uC73C\uB85C \uB5A0\uB098\uB294 \uC5EC\uB984 \uCCA0\uC0C8\uC608\uC694."}),ct("hedgehog","\uACE0\uC2B4\uB3C4\uCE58",2,2,4,1,"bug",{...nt("cold"),...Jt("thorn"),r:"\uD55C\uAD6D\xB7\uC720\uB7FD",f:"\uC704\uD5D8\uD558\uBA74 \uBAB8\uC744 \uB3D9\uADF8\uB797\uAC8C \uB9D0\uC544 \uAC00\uC2DC\uB97C \uC138\uC6CC\uC694. \uACA8\uC6B8\uC5D0\uB294 \uACA8\uC6B8\uC7A0\uC744 \uC790\uC694."}),ct("waterdeer","\uACE0\uB77C\uB2C8",2,3,3,2,"plant",{r:"\uD55C\uAD6D\xB7\uC911\uAD6D",f:"\uBFD4\uC774 \uC5C6\uACE0 \uC218\uCEF7\uC740 \uAE34 \uC1A1\uACF3\uB2C8\uAC00 \uC788\uC5B4\uC694. \uC138\uACC4\uC5D0\uC11C \uD55C\uAD6D\uACFC \uC911\uAD6D\uC5D0 \uC8FC\uB85C \uC0B4\uC544\uC694."}),ct("crane","\uB450\uB8E8\uBBF8",3,2,4,2,"fish bug plant",{...nt("cold"),play:[["draw",1]],r:"\uD55C\uAD6D\xB7\uB7EC\uC2DC\uC544\xB7\uC77C\uBCF8",f:"\uCD94\uC6B4 \uBD81\uCABD\uC5D0\uC11C \uC5EC\uB984\uC744 \uB098\uACE0 \uACA8\uC6B8\uC5D0 \uC6B0\uB9AC\uB098\uB77C \uCCA0\uC6D0\uACFC \uC5F0\uCC9C \uAC19\uC740 \uACF3\uC73C\uB85C \uC624\uB294 \uACA8\uC6B8 \uCCA0\uC0C8\uC608\uC694."}),ct("redfox","\uBD89\uC740\uC5EC\uC6B0",3,3,4,2,"meat bug",{...nt("cold"),eat:[["draw",1]],r:"\uD55C\uAD6D\xB7\uC720\uB7FD",f:"\uC950\uC640 \uACE4\uCDA9, \uC5F4\uB9E4\uAE4C\uC9C0 \uBA39\uC5B4\uC694. \uC6B0\uB9AC\uB098\uB77C\uC5D0\uC11C\uB294 \uAC70\uC758 \uC0AC\uB77C\uC838 \uC18C\uBC31\uC0B0\uC5D0\uC11C \uB2E4\uC2DC \uB298\uB9AC\uACE0 \uC788\uC5B4\uC694."}),ct("eagleowl","\uC218\uB9AC\uBD80\uC5C9\uC774",4,5,4,2,"meat",{...nt("cold"),...Jt("hide"),r:"\uD55C\uAD6D\xB7\uC720\uB7FD",f:"\uB0A0\uAC1C\uAE43 \uAC00\uC7A5\uC790\uB9AC\uAC00 \uBD80\uB4DC\uB7EC\uC6CC\uC11C \uAC70\uC758 \uC18C\uB9AC \uC5C6\uC774 \uB0A0\uC544 \uBC24\uC5D0 \uC0AC\uB0E5\uD574\uC694."}),ct("boar","\uBA67\uB3FC\uC9C0",4,5,5,3,"plant bug",{...nt("cold"),r:"\uD55C\uAD6D\xB7\uC720\uB7FD",f:"\uCF54\uB85C \uB545\uC744 \uD30C\uD5E4\uCCD0 \uBFCC\uB9AC\uC640 \uBC8C\uB808\uB97C \uBA39\uC5B4\uC694. \uC774\uB54C \uD759\uC774 \uC11E\uC5EC \uC528\uC557\uC774 \uC2F9\uD2B8\uAE30\uB3C4 \uD574\uC694."}),ct("panda","\uB300\uC655\uD310\uB2E4",5,4,8,3,"plant",{...nt("cold rain"),...Jt("guard"),r:"\uC911\uAD6D \uC4F0\uCD28\uC131",f:"\uD558\uB8E8\uC758 \uC808\uBC18\uCBE4\uC744 \uB300\uB098\uBB34\uB97C \uBA39\uC73C\uBA70 \uBCF4\uB0B4\uC694."}),ct("moonbear","\uBC18\uB2EC\uAC00\uC2B4\uACF0",6,6,8,3,"meat plant",{...nt("cold"),turn:[["heal",2,"self"]],r:"\uD55C\uAD6D \uC9C0\uB9AC\uC0B0",f:"\uAC00\uC2B4\uC5D0 \uBC18\uB2EC\uBB34\uB2AC\uAC00 \uC788\uC5B4\uC694. \uBA39\uC774\uAC00 \uC801\uC740 \uACA8\uC6B8\uC5D0\uB294 \uBC14\uC704\uAD74\uC774\uB098 \uB098\uBB34 \uAD6C\uBA4D\uC5D0\uC11C \uACA8\uC6B8\uC7A0\uC744 \uC790\uC694."}),Ie("rice","\uBCBC",2,3,{...nt("heat rain"),turn:[["heal",2,"me"]],end:[["heal",1,"allies"]],r:"\uD55C\uAD6D\xB7\uC911\uAD6D\xB7\uC77C\uBCF8",f:"\uC5EC\uB984\uC5D0 \uB365\uACE0 \uBE44\uAC00 \uB9CE\uC774 \uC624\uB294 \uACF3\uC5D0\uC11C \uC798 \uC790\uB77C\uC694. \uC300\uC740 \uB9CE\uC740 \uC544\uC2DC\uC544 \uC0AC\uB78C\uB4E4\uC758 \uC8FC\uC2DD\uC774\uC5D0\uC694."}),Ie("oak","\uCC38\uB098\uBB34",3,6,{big:1,...nt("cold rain"),end:[["buff",0,1,"randAnimal"]],r:"\uD55C\uAD6D\xB7\uC720\uB7FD",f:"\uAC00\uC744\uC5D0 \uC78E\uC744 \uB5A8\uC5B4\uB728\uB9AC\uACE0 \uACA8\uC6B8\uC744 \uB098\uB294 \uB113\uC740\uC78E\uB098\uBB34\uC608\uC694. \uB3C4\uD1A0\uB9AC\uB294 \uC5EC\uB7EC \uB3D9\uBB3C\uC758 \uBA39\uC774\uAC00 \uB3FC\uC694."}),Ie("olive","\uC62C\uB9AC\uBE0C\uB098\uBB34",3,5,{big:1,...nt("heat dry"),turn:[["heal",2,"me"]],r:"\uC2A4\uD398\uC778\xB7\uC774\uD0C8\uB9AC\uC544\xB7\uADF8\uB9AC\uC2A4",f:"\uC5EC\uB984\uC5D0 \uB365\uACE0 \uBA54\uB9C8\uB978 \uC9C0\uC911\uD574 \uB458\uB808\uC5D0\uC11C \uC798 \uC790\uB77C\uC694. \uB450\uAECD\uACE0 \uB2E8\uB2E8\uD55C \uC78E\uC774 \uBB3C\uC744 \uC544\uAEF4 \uC918\uC694."}),sn("hanbok","\uD55C\uBCF5",3,4,"heat cold",{play:[["heal",2,"me"]],r:"\uD55C\uAD6D",f:"\uC5EC\uB984\uC5D0\uB294 \uBC14\uB78C\uC774 \uC798 \uD1B5\uD558\uB294 \uBAA8\uC2DC\uC640 \uC0BC\uBCA0\uB85C, \uACA8\uC6B8\uC5D0\uB294 \uC19C\uC744 \uB123\uC5B4 \uB204\uBE48 \uCC9C\uC73C\uB85C \uC9C0\uC5B4 \uC785\uC5C8\uC5B4\uC694."}),sn("kilt","\uD0AC\uD2B8",2,3,"rain cold",{r:"\uC601\uAD6D \uC2A4\uCF54\uD2C0\uB79C\uB4DC",f:"\uC591\uD138\uB85C \uC9E0 \uCCB4\uD06C\uBB34\uB2AC \uCC9C\uC744 \uD5C8\uB9AC\uC5D0 \uB458\uB7EC \uC785\uC5B4\uC694. \uBE44\uAC00 \uC7A6\uACE0 \uC11C\uB298\uD55C \uB0A0\uC528\uC5D0 \uC591\uD138 \uCC9C\uC774 \uBAB8\uC744 \uB530\uB73B\uD558\uAC8C \uD574 \uC918\uC694."}),Rn("hanok","\uD55C\uC625",4,"heat cold",{turn:[["heal",1,"me"],["heal",1,"allies"]],r:"\uD55C\uAD6D",f:"\uC628\uB3CC\uB85C \uACA8\uC6B8\uC744 \uB530\uB73B\uD558\uAC8C, \uBC14\uB78C\uC774 \uD1B5\uD558\uB294 \uB9C8\uB8E8\uB85C \uC5EC\uB984\uC744 \uC2DC\uC6D0\uD558\uAC8C \uBCF4\uB0B4\uC694."}),Rn("whitehouse","\uD558\uC580 \uBCBD \uC9D1",3,"heat dry",{turn:[["buff",0,1,"rand"]],r:"\uADF8\uB9AC\uC2A4",f:"\uBCBD\uC744 \uD558\uC597\uAC8C \uCE60\uD574 \uC5EC\uB984\uC758 \uAC15\uD55C \uD587\uBCD5\uC744 \uBC18\uC0AC\uD558\uACE0, \uCC3D\uC744 \uC791\uAC8C \uB0B4\uC5B4 \uB354\uC6B4 \uACF5\uAE30\uB97C \uB9C9\uC544\uC694."}),ee("kimchi","\uAE40\uCE58","food",2,[["heal",3,"any"],["draw",1]],{r:"\uD55C\uAD6D",f:"\uCC44\uC18C\uAC00 \uB098\uC9C0 \uC54A\uB294 \uCD94\uC6B4 \uACA8\uC6B8\uC5D0\uB3C4 \uBA39\uC73C\uB824\uACE0 \uC18C\uAE08\uC5D0 \uC808\uC5EC \uC775\uD78C \uC74C\uC2DD\uC774\uC5D0\uC694."}),ee("pasta","\uD30C\uC2A4\uD0C0","food",2,[["buff",2,2,"ally"]],{r:"\uC774\uD0C8\uB9AC\uC544",f:"\uBC00\uAC00\uB8E8\uB85C \uB9CC\uB4E0 \uBA74\uC774\uC5D0\uC694. \uB365\uACE0 \uBA54\uB9C8\uB978 \uC5EC\uB984\uC744 \uC774\uC6A9\uD574 \uBA74\uC744 \uB9D0\uB824 \uC624\uB798 \uB450\uACE0 \uBA39\uC5C8\uC5B4\uC694."}),ee("chuseok","\uCD94\uC11D","life",4,[["buff",1,1,"allies"],["draw",1]],{r:"\uD55C\uAD6D",f:"\uACE1\uC2DD\uACFC \uACFC\uC77C\uC744 \uAC70\uB450\uB294 \uAC00\uC744\uC5D0 \uAC10\uC0AC\uD558\uBA70 \uC9C0\uB0B4\uB294 \uBA85\uC808\uC774\uC5D0\uC694. \uD585\uC300\uB85C \uC1A1\uD3B8\uC744 \uBE5A\uC5B4\uC694."}),ee("monsoon","\uC7A5\uB9C8","nature",2,[["weather","rain"],["buff",0,3,"plants"],["draw",1]],{r:"\uD55C\uAD6D\xB7\uC911\uAD6D\xB7\uC77C\uBCF8",f:"\uCD08\uC5EC\uB984\uC5D0 \uC5EC\uB7EC \uB0A0 \uBE44\uAC00 \uC774\uC5B4\uC838\uC694. \uC774 \uBE44\uAC00 \uBCBC\uB18D\uC0AC\uC5D0 \uAF2D \uD544\uC694\uD55C \uBB3C\uC774 \uB3FC\uC694."})];oi.taiga=[ct("snowhare","\uB208\uB367\uC2E0\uD1A0\uB07C",1,1,2,1,"plant",{...nt("cold"),...Jt("hide"),r:"\uCE90\uB098\uB2E4\xB7\uC54C\uB798\uC2A4\uCE74",f:"\uC5EC\uB984\uC5D0\uB294 \uAC08\uC0C9, \uACA8\uC6B8\uC5D0\uB294 \uD770\uC0C9\uC73C\uB85C \uD138 \uC0C9\uC774 \uBC14\uB00C\uC5B4\uC694. \uB113\uC740 \uB4B7\uBC1C \uB355\uBD84\uC5D0 \uB208\uC5D0 \uC798 \uBE60\uC9C0\uC9C0 \uC54A\uC544\uC694."}),ct("woodpecker","\uAE4C\uB9C9\uB531\uB530\uAD6C\uB9AC",2,2,2,1,"bug",{...nt("cold"),play:[["dmg",1,"foeU"]],r:"\uB7EC\uC2DC\uC544\xB7\uBD81\uC720\uB7FD",f:"\uBD80\uB9AC\uB85C \uB098\uBB34\uB97C \uCABC\uC544 \uBC8C\uB808\uB97C \uC7A1\uACE0 \uB465\uC9C0\uB97C \uD30C\uC694. \uBE48 \uB465\uC9C0\uB294 \uB2E4\uB978 \uB3D9\uBB3C\uC758 \uC9D1\uC774 \uB3FC\uC694."}),ct("salmon","\uC5F0\uC5B4",2,3,2,1,"bug",{...nt("cold"),fish:1,r:"\uBD81\uD0DC\uD3C9\uC591\uACFC \uB458\uB808\uC758 \uAC15",f:"\uAC15\uC5D0\uC11C \uD0DC\uC5B4\uB098 \uBC14\uB2E4\uC5D0\uC11C \uC790\uB780 \uB4A4, \uC54C\uC744 \uB0B3\uC73C\uB824\uACE0 \uD0DC\uC5B4\uB09C \uAC15\uC73C\uB85C \uAC70\uC2AC\uB7EC \uC62C\uB77C\uC640\uC694."}),ct("beaver","\uBE44\uBC84",2,1,4,2,"plant",{...nt("cold"),play:[["armor",2]],r:"\uCE90\uB098\uB2E4\xB7\uBD81\uC720\uB7FD",f:"\uB098\uBB34\uB97C \uAC09\uC544 \uB310\uC744 \uB9CC\uB4E4\uC5B4\uC694. \uB310\uC774 \uB9CC\uB4E0 \uC5F0\uBABB\uC5D0\uC11C \uB9CE\uC740 \uC0DD\uBB3C\uC774 \uC0B4\uC544\uC694."}),ct("sable","\uAC80\uC740\uB2F4\uBE44",3,3,3,2,"meat",{...nt("cold"),...Jt("rush"),r:"\uC2DC\uBCA0\uB9AC\uC544",f:"\uBD80\uB4DC\uB7FD\uACE0 \uB530\uB73B\uD55C \uD138 \uB54C\uBB38\uC5D0 \uC0AC\uB78C\uB4E4\uC774 \uB9CE\uC774 \uC7A1\uC544\uC11C \uD55C\uB54C \uC218\uAC00 \uD06C\uAC8C \uC904\uC5C8\uC5B4\uC694."}),ct("wolf","\uD68C\uC0C9\uB291\uB300",3,3,4,2,"meat",{...nt("cold"),play:[["if","animals",[["buff",1,1,"self"]]]],r:"\uB7EC\uC2DC\uC544\xB7\uCE90\uB098\uB2E4",f:"\uBB34\uB9AC\uB97C \uC9C0\uC5B4 \uC790\uAE30\uBCF4\uB2E4 \uD070 \uC0AC\uC2B4\uB3C4 \uD568\uAED8 \uC0AC\uB0E5\uD574\uC694."}),ct("wolverine","\uC6B8\uBC84\uB9B0",4,3,4,2,"meat",{...nt("cold"),...Jt("shell"),r:"\uCE90\uB098\uB2E4\xB7\uC2DC\uBCA0\uB9AC\uC544",f:"\uBAB8\uC9D1\uC740 \uC791\uC9C0\uB9CC \uD798\uC774 \uC138\uC694. \uD138\uC5D0 \uC11C\uB9AC\uAC00 \uC798 \uB2EC\uB77C\uBD99\uC9C0 \uC54A\uC544\uC694."}),ct("lynx","\uC2A4\uB77C\uC18C\uB2C8",4,5,4,2,"meat",{...nt("cold"),...Jt("hide"),r:"\uC2DC\uBCA0\uB9AC\uC544\xB7\uBD81\uC720\uB7FD",f:"\uBC1C\uC774 \uD06C\uACE0 \uD138\uC774 \uB9CE\uC544\uC11C \uB208\uC2E0\uC744 \uC2E0\uC740 \uAC83\uCC98\uB7FC \uB208 \uC704\uB97C \uAC78\uC5B4\uC694."}),ct("moose","\uBB34\uC2A4",6,5,9,4,"plant",{...nt("cold"),...Jt("guard"),r:"\uCE90\uB098\uB2E4\xB7\uBD81\uC720\uB7FD",f:"\uC138\uACC4\uC5D0\uC11C \uAC00\uC7A5 \uD070 \uC0AC\uC2B4\uC774\uC5D0\uC694. \uAE34 \uB2E4\uB9AC\uB85C \uAE4A\uC740 \uB208\uC744 \uD5E4\uCE58\uACE0 \uAC78\uC5B4\uC694."}),ct("brownbear","\uBD88\uACF0",6,6,7,3,"meat fish plant",{...nt("cold"),eat:[["heal",4,"me"]],r:"\uB7EC\uC2DC\uC544\xB7\uCE90\uB098\uB2E4",f:"\uAC00\uC744\uC5D0 \uC5F0\uC5B4\uC640 \uC5F4\uB9E4\uB97C \uC794\uB729 \uBA39\uC5B4 \uC9C0\uBC29\uC744 \uC313\uACE0 \uACA8\uC6B8\uC7A0\uC5D0 \uB4E4\uC5B4\uAC00\uC694."}),ct("tiger","\uC2DC\uBCA0\uB9AC\uC544\uD638\uB791\uC774",7,7,7,3,"meat",{...nt("cold"),play:[["dmg",2,"foeU"]],r:"\uB7EC\uC2DC\uC544 \uC5F0\uD574\uC8FC",f:"\uD638\uB791\uC774 \uAC00\uC6B4\uB370 \uBAB8\uC9D1\uC774 \uD070 \uD3B8\uC774\uACE0 \uD138\uC774 \uAE38\uACE0 \uBE7D\uBE7D\uD574\uC11C \uC601\uD558 30\uB3C4 \uCD94\uC704\uB3C4 \uACAC\uB38C\uC694."}),Ie("lingonberry","\uC6D4\uADE4",2,3,{...nt("cold"),turn:[["heal",2,"me"]],r:"\uC2A4\uC6E8\uB374\xB7\uD540\uB780\uB4DC",f:"\uBC14\uB298\uC78E\uB098\uBB34 \uC232 \uBC14\uB2E5\uC5D0\uC11C \uC790\uB77C\uB294 \uC0C8\uCF64\uD55C \uBE68\uAC04 \uC5F4\uB9E4\uC608\uC694. \uBD81\uC720\uB7FD\uC5D0\uC11C\uB294 \uC7BC\uC73C\uB85C \uB9CE\uC774 \uBA39\uC5B4\uC694."}),Ie("birch","\uC790\uC791\uB098\uBB34",3,5,{big:1,...nt("cold"),turn:[["armor",1]],r:"\uB7EC\uC2DC\uC544\xB7\uD540\uB780\uB4DC",f:"\uD558\uC580 \uB098\uBB34\uAECD\uC9C8\uC774 \uD587\uBE5B\uC744 \uBC18\uC0AC\uD574, \uACA8\uC6B8\uC5D0 \uC904\uAE30\uAC00 \uAC11\uC790\uAE30 \uB179\uC558\uB2E4 \uC5BC\uBA70 \uD130\uC9C0\uB294 \uAC83\uC744 \uB9C9\uC544 \uC918\uC694."}),Ie("spruce","\uAC00\uBB38\uBE44\uB098\uBB34",4,10,{big:1,...nt("cold"),...Jt("guard"),r:"\uC2DC\uBCA0\uB9AC\uC544\xB7\uCE90\uB098\uB2E4",f:"\uBFB0\uC871\uD55C \uBC14\uB298\uC78E\uACFC \uACE0\uAE54 \uBAA8\uC591 \uB355\uBD84\uC5D0 \uB208\uC774 \uC798 \uBBF8\uB044\uB7EC\uC838 \uB0B4\uB824\uC694. \uC774\uB7F0 \uBC14\uB298\uC78E\uB098\uBB34 \uC232\uC744 \uD0C0\uC774\uAC00\uB77C\uACE0 \uD574\uC694."}),sn("ushanka","\uC6B0\uC0E8\uCE74\uC640 \uD138\uC678\uD22C",3,5,"cold",{r:"\uB7EC\uC2DC\uC544",f:"\uADC0\uAE4C\uC9C0 \uB36E\uB294 \uD138\uBAA8\uC790\uC640 \uB450\uAEBC\uC6B4 \uC678\uD22C\uC608\uC694. \uACA8\uC6B8\uC774 \uAE38\uACE0 \uBAB9\uC2DC \uCD94\uC6B4 \uACF3\uC5D0\uC11C \uBAB8\uC758 \uC5F4\uC744 \uC9C0\uCF1C \uC918\uC694."}),sn("valenki","\uBC1C\uB80C\uD0A4",2,3,"cold",{play:[["heal",2,"me"]],r:"\uB7EC\uC2DC\uC544",f:"\uC591\uD138\uC744 \uB20C\uB7EC\uC11C \uB9CC\uB4E0 \uACA8\uC6B8 \uC7A5\uD654\uC608\uC694. \uB9C8\uB974\uACE0 \uCD94\uC6B4 \uB208\uAE38\uC5D0\uC11C \uBC1C\uC744 \uB530\uB73B\uD558\uAC8C \uD574\uC694."}),Rn("izba","\uD1B5\uB098\uBB34\uC9D1",3,"cold",{turn:[["armor",1]],r:"\uB7EC\uC2DC\uC544",f:"\uBC14\uB298\uC78E\uB098\uBB34 \uC232\uC5D0\uC11C \uAD6C\uD558\uAE30 \uC26C\uC6B4 \uD1B5\uB098\uBB34\uB85C \uC9C0\uC5B4\uC694. \uB098\uBB34\uB294 \uC5F4\uC744 \uC798 \uBE7C\uC557\uAE30\uC9C0 \uC54A\uC544 \uB530\uB73B\uD574\uC694."}),Rn("steeproof","\uBFB0\uC871\uC9C0\uBD95 \uC9D1",4,"cold rain",{turn:[["buff",1,1,"randAnimal"]],r:"\uCE90\uB098\uB2E4\xB7\uB178\uB974\uC6E8\uC774",f:"\uC9C0\uBD95\uC744 \uAC00\uD30C\uB974\uAC8C \uB9CC\uB4E4\uC5B4 \uBB34\uAC70\uC6B4 \uB208\uC774 \uC313\uC774\uC9C0 \uC54A\uACE0 \uBBF8\uB044\uB7EC\uC838 \uB0B4\uB9AC\uAC8C \uD574\uC694."}),ee("borscht","\uBCF4\uB974\uC2DC","food",2,[["heal",6,"any"]],{r:"\uC6B0\uD06C\uB77C\uC774\uB098\xB7\uB7EC\uC2DC\uC544",f:"\uBD89\uC740 \uBE44\uD2B8\uB97C \uB123\uACE0 \uC624\uB798 \uB053\uC778 \uB530\uB73B\uD55C \uAD6D\uC774\uC5D0\uC694. \uBE44\uD2B8\uB294 \uC11C\uB298\uD55C \uACF3\uC5D0\uC11C\uB3C4 \uC798 \uC790\uB77C\uC694."}),ee("maplesyrup","\uBA54\uC774\uD50C \uC2DC\uB7FD","food",1,[["buff",1,2,"ally"]],{r:"\uCE90\uB098\uB2E4",f:"\uC774\uB978 \uBD04, \uBC24\uC5D0\uB294 \uC5BC\uACE0 \uB0AE\uC5D0\uB294 \uB179\uC744 \uB54C \uB2E8\uD48D\uB098\uBB34\uC5D0\uC11C \uB098\uC624\uB294 \uC218\uC561\uC744 \uC878\uC5EC\uC11C \uB9CC\uB4E4\uC5B4\uC694."}),ee("sauna","\uC0AC\uC6B0\uB098","life",3,[["heal",5,"me"],["clear"]],{r:"\uD540\uB780\uB4DC",f:"\uB728\uAC81\uAC8C \uB2EC\uAD70 \uB3CC\uC5D0 \uBB3C\uC744 \uBFCC\uB824 \uBAB8\uC744 \uB370\uC6B0\uB294 \uBAA9\uC695\uC774\uC5D0\uC694. \uAE34 \uACA8\uC6B8\uC744 \uB098\uB294 \uD540\uB780\uB4DC \uC0AC\uB78C\uB4E4\uC758 \uBB38\uD654\uC608\uC694."}),ee("firstsnow","\uCCAB\uB208","nature",2,[["weather","cold"],["draw",1]],{r:"\uB0C9\uB300 \uC9C0\uC5ED",f:"\uB0C9\uB300 \uC9C0\uC5ED\uC740 \uACA8\uC6B8\uC774 \uAE38\uC5B4\uC11C \uB208\uC774 \uC77C\uCC0D \uB0B4\uB9AC\uACE0 \uBD04\uAE4C\uC9C0 \uC313\uC5EC \uC788\uB294 \uACF3\uC774 \uB9CE\uC544\uC694."})];oi.polar=[ct("lemming","\uB808\uBC0D",1,1,1,1,"plant",{...nt("cold"),die:[["draw",1]],r:"\uBD81\uADF9 \uB458\uB808 \uD230\uB4DC\uB77C",f:"\uACA8\uC6B8\uC5D0\uB3C4 \uB208 \uBC11\uC5D0 \uAD74\uC744 \uD30C\uACE0 \uC0B4\uC544\uC694. \uC5EC\uC6B0\uC640 \uC62C\uBE7C\uBBF8\uC758 \uC911\uC694\uD55C \uBA39\uC774\uC608\uC694."}),ct("arctictern","\uBD81\uADF9\uC81C\uBE44\uAC08\uB9E4\uAE30",2,2,1,1,"fish",{...nt("cold"),...Jt("rush"),play:[["draw",1]],r:"\uBD81\uADF9\uACFC \uB0A8\uADF9",f:"\uD574\uB9C8\uB2E4 \uBD81\uADF9\uACFC \uB0A8\uADF9\uC744 \uC624\uAC00\uC694. \uB3D9\uBB3C \uAC00\uC6B4\uB370 \uAC00\uC7A5 \uBA3C \uAC70\uB9AC\uB97C \uC5EC\uD589\uD574\uC694."}),ct("arcticfox","\uBD81\uADF9\uC5EC\uC6B0",2,2,2,2,"meat",{...nt("cold"),r:"\uBD81\uADF9 \uB458\uB808",f:"\uADC0\uC640 \uB2E4\uB9AC\uAC00 \uC9E7\uC544\uC11C \uC5F4\uC744 \uB35C \uBE7C\uC557\uACA8\uC694. \uACA8\uC6B8\uC5D0\uB294 \uD138\uC774 \uD558\uC597\uAC8C \uBC14\uB00C\uC5B4\uC694."}),ct("sleddog","\uC370\uB9E4\uAC1C",3,3,1,2,"",{...nt("cold"),...Jt("rush"),r:"\uADF8\uB9B0\uB780\uB4DC\xB7\uC54C\uB798\uC2A4\uCE74",f:"\uB450 \uACB9 \uD138\uB85C \uCD94\uC704\uB97C \uACAC\uB514\uBA70 \uB208 \uC704\uC5D0\uC11C \uC370\uB9E4\uB97C \uB04C\uC5B4 \uC0AC\uB78C\uACFC \uC9D0\uC744 \uB0A0\uB790\uC5B4\uC694."}),ct("snowyowl","\uD770\uC62C\uBE7C\uBBF8",3,3,2,2,"meat",{...nt("cold"),eat:[["draw",1]],r:"\uBD81\uADF9 \uB458\uB808 \uD230\uB4DC\uB77C",f:"\uBC1C\uAC00\uB77D\uAE4C\uC9C0 \uAE43\uD138\uB85C \uB36E\uC5EC \uC788\uC5B4\uC694. \uD574\uAC00 \uC9C0\uC9C0 \uC54A\uB294 \uC5EC\uB984\uC5D0\uB294 \uB0AE\uC5D0\uB3C4 \uC0AC\uB0E5\uD574\uC694."}),ct("harpseal","\uD558\uD504\uBB3C\uBC94",3,2,3,2,"fish",{...nt("cold"),...Jt("shell"),r:"\uBD81\uADF9\uD574\xB7\uBD81\uB300\uC11C\uC591",f:"\uC0C8\uB07C\uB294 \uD558\uC580 \uD138\uB85C \uB36E\uC5EC \uC788\uACE0, \uC790\uB77C\uBA74\uC11C \uB450\uAEBC\uC6B4 \uC9C0\uBC29\uC774 \uC0DD\uACA8 \uCC2C \uBC14\uB2E4\uC5D0\uC11C\uB3C4 \uC0B4\uC544\uC694."}),ct("reindeer","\uC21C\uB85D",4,4,4,3,"plant",{...nt("cold"),play:[["armor",2]],r:"\uBD81\uC720\uB7FD\xB7\uC2DC\uBCA0\uB9AC\uC544\xB7\uC54C\uB798\uC2A4\uCE74",f:"\uB113\uC740 \uBC1C\uAD7D\uC73C\uB85C \uB208\uC744 \uD30C\uD5E4\uCCD0 \uC774\uB07C\uCC98\uB7FC \uC0DD\uAE34 \uC9C0\uC758\uB958\uB97C \uBA39\uC5B4\uC694. \uC554\uCEF7\uC5D0\uAC8C\uB3C4 \uBFD4\uC774 \uC788\uC5B4\uC694."}),ct("penguin","\uD669\uC81C\uD3AD\uADC4",4,2,4,2,"fish",{...nt("cold"),...Jt("guard"),play:[["buff",0,1,"animals"]],r:"\uB0A8\uADF9",f:"\uC218\uCC9C \uB9C8\uB9AC\uAC00 \uBAB8\uC744 \uBC14\uC2F9 \uBD99\uC774\uACE0 \uBC88\uAC08\uC544 \uC548\uCABD\uC73C\uB85C \uB4E4\uC5B4\uAC00\uBA70 \uCD94\uC704\uB97C \uACAC\uB38C\uC694."}),ct("walrus","\uBC14\uB2E4\uCF54\uB07C\uB9AC",5,3,6,3,"",{...nt("cold"),play:[["freeze","foeU"]],r:"\uBD81\uADF9\uD574",f:"\uAE34 \uC5C4\uB2C8\uB97C \uC5BC\uC74C\uC5D0 \uAC78\uACE0 \uBB3C \uBC16\uC73C\uB85C \uC62C\uB77C\uC640\uC694. \uC8FC\uB85C \uBC14\uB2E4 \uBC11 \uC870\uAC1C\uB97C \uBA39\uC5B4\uC694."}),ct("polarbear","\uBD81\uADF9\uACF0",7,5,8,3,"meat fish",{...nt("cold"),play:[["if","w:cold",[["buff",2,2,"self"]]]],r:"\uBD81\uADF9",f:"\uBC14\uB2E4 \uC5BC\uC74C \uC704\uC5D0\uC11C \uBB3C\uBC94\uC744 \uC0AC\uB0E5\uD574\uC694. \uC9C0\uAD6C\uAC00 \uB354\uC6CC\uC838 \uC5BC\uC74C\uC774 \uC904\uBA74\uC11C \uC0B4 \uACF3\uC744 \uC783\uACE0 \uC788\uC5B4\uC694."}),ct("orca","\uBC94\uACE0\uB798",8,7,8,4,"meat fish",{...nt("cold"),play:[["freeze","foes"]],r:"\uB0A8\uADF9\uD574\xB7\uBD81\uADF9\uD574",f:"\uBB34\uB9AC\uAC00 \uD798\uC744 \uBAA8\uC544 \uD30C\uB3C4\uB97C \uC77C\uC73C\uCF1C \uC5BC\uC74C \uC704\uC758 \uBB3C\uBC94\uC744 \uB5A8\uC5B4\uB728\uB824 \uC0AC\uB0E5\uD558\uAE30\uB3C4 \uD574\uC694."}),Ie("arcticwillow","\uBD81\uADF9\uBC84\uB4E4",2,4,{...nt("cold"),end:[["buff",0,1,"randAnimal"]],r:"\uBD81\uADF9 \uB458\uB808 \uD230\uB4DC\uB77C",f:"\uB098\uBB34\uC778\uB370\uB3C4 \uD0A4\uAC00 \uC190\uAC00\uB77D \uAE38\uC774\uCBE4\uC774\uC5D0\uC694. \uB545\uC5D0 \uBC14\uC2F9 \uBD99\uC5B4 \uCC2C \uBC14\uB78C\uC744 \uD53C\uD574\uC694."}),Ie("arcticpoppy","\uBD81\uADF9\uC591\uADC0\uBE44",2,3,{...nt("cold"),turn:[["heal",2,"me"]],r:"\uADF8\uB9B0\uB780\uB4DC\xB7\uC2A4\uBC1C\uBC14\uB974",f:"\uAF43\uC774 \uD574\uB97C \uB530\uB77C \uB3CC\uBA74\uC11C \uBCD5\uC744 \uBAA8\uC544\uC694. \uC9E7\uC740 \uC5EC\uB984 \uB3D9\uC548 \uC5BC\uB978 \uAF43\uC744 \uD53C\uC6B0\uACE0 \uC528\uB97C \uB9FA\uC5B4\uC694."}),Ie("cottongrass","\uD669\uC0C8\uD480",3,5,{...nt("cold rain"),turn:[["armor",1]],r:"\uBD81\uADF9 \uB458\uB808 \uD230\uB4DC\uB77C",f:"\uC9E7\uC740 \uC5EC\uB984, \uC5B8 \uB545\uC758 \uAC89\uC774 \uB179\uC544 \uC0DD\uAE34 \uCD95\uCD95\uD55C \uB545\uC5D0\uC11C \uC19C\uD138 \uAC19\uC740 \uC5F4\uB9E4\uB97C \uB9FA\uC5B4\uC694."}),sn("anorak","\uC544\uB178\uB77D",3,5,"cold",{r:"\uADF8\uB9B0\uB780\uB4DC\xB7\uCE90\uB098\uB2E4 \uBD81\uBD80",f:"\uC774\uB204\uC774\uD2B8\uAC00 \uC21C\uB85D\uC774\uB098 \uBB3C\uBC94 \uAC00\uC8FD\uC73C\uB85C \uC9C0\uC740 \uBAA8\uC790 \uB2EC\uB9B0 \uC637\uC774\uC5D0\uC694. \uCC2C \uBC14\uB78C\uC774 \uB4E4\uC5B4\uC624\uC9C0 \uC54A\uAC8C \uBA38\uB9AC\uBD80\uD130 \uB4A4\uC9D1\uC5B4\uC368\uC11C \uC785\uC5B4\uC694."}),sn("gakti","\uC0AC\uBBF8\uC871 \uAC00\uD06C\uD2F0",2,3,"cold",{play:[["summon","fawn",1]],r:"\uB178\uB974\uC6E8\uC774\xB7\uC2A4\uC6E8\uB374\xB7\uD540\uB780\uB4DC",f:"\uC21C\uB85D\uC744 \uCE58\uBA70 \uC0B4\uC544\uC628 \uC0AC\uBBF8\uC871\uC758 \uC804\uD1B5 \uC637\uC774\uC5D0\uC694. \uB450\uAEBC\uC6B4 \uBAA8\uC9C1\uC5D0 \uBC1D\uC740 \uB760\uB97C \uB458\uB7EC \uAFB8\uBA70\uC694."}),Rn("igloo","\uC774\uAE00\uB8E8",3,"cold",{play:[["freeze","randFoe"]],turn:[["heal",1,"allies"]],r:"\uADF8\uB9B0\uB780\uB4DC\xB7\uCE90\uB098\uB2E4 \uBD81\uBD80",f:"\uB208 \uBCBD\uB3CC\uC744 \uC313\uC544 \uB9CC\uB4E0 \uC9D1\uC774\uC5D0\uC694. \uC774\uB204\uC774\uD2B8\uAC00 \uC0AC\uB0E5\uC744 \uB098\uAC14\uC744 \uB54C \uC7A0\uC2DC \uBA38\uBB3C\uB824\uACE0 \uC9C0\uC5C8\uC5B4\uC694."}),Rn("pilehouse","\uC5B8 \uB545 \uC704 \uAE30\uB465\uC9D1",4,"cold",{turn:[["armor",1],["heal",1,"me"]],r:"\uC2DC\uBCA0\uB9AC\uC544\xB7\uC54C\uB798\uC2A4\uCE74",f:"\uC9D1\uC758 \uC5F4\uAE30\uAC00 \uC5B8 \uB545\uC744 \uB179\uC774\uBA74 \uC9D1\uC774 \uAE30\uC6B8 \uC218 \uC788\uC5B4\uC694. \uADF8\uB798\uC11C \uAE30\uB465\uC744 \uBC15\uC544 \uBC14\uB2E5\uC744 \uB744\uC6CC\uC694."}),ee("stockfish","\uB9D0\uB9B0 \uB300\uAD6C","food",1,[["heal",4,"any"]],{r:"\uB178\uB974\uC6E8\uC774 \uBD81\uBD80",f:"\uCC28\uACE0 \uB9C8\uB978 \uBC14\uB2F7\uBC14\uB78C\uC5D0 \uB300\uAD6C\uB97C \uBA87 \uB2EC \uB3D9\uC548 \uB9D0\uB824\uC694. \uC18C\uAE08 \uC5C6\uC774\uB3C4 \uC624\uB798 \uB450\uACE0 \uBA39\uC744 \uC218 \uC788\uC5B4\uC694."}),ee("stroganina","\uC2A4\uD2B8\uB85C\uAC00\uB2C8\uB098","food",2,[["buff",2,2,"ally"]],{r:"\uC2DC\uBCA0\uB9AC\uC544 \uBD81\uBD80",f:"\uAF41\uAF41 \uC5B8 \uC0DD\uC120\uC744 \uC587\uAC8C \uAE4E\uC544 \uBA39\uB294 \uC74C\uC2DD\uC774\uC5D0\uC694. \uCC44\uC18C\uAC00 \uADC0\uD55C \uACF3\uC5D0\uC11C \uB0A0\uC0DD\uC120\uC73C\uB85C \uC601\uC591\uC744 \uC5BB\uC5C8\uC5B4\uC694."}),ee("herding","\uC21C\uB85D \uC720\uBAA9","life",4,[["summon","fawn",2],["armor",2]],{r:"\uBD81\uC720\uB7FD\xB7\uC2DC\uBCA0\uB9AC\uC544",f:"\uB18D\uC0AC\uC9D3\uAE30 \uC5B4\uB824\uC6B4 \uD230\uB4DC\uB77C\uC5D0\uC11C \uC21C\uB85D\uC744 \uBAB0\uACE0 \uBA39\uC774\uB97C \uCC3E\uC544\uB2E4\uB2C8\uBA70 \uC0B4\uC544\uC694. \uACE0\uAE30\uC640 \uAC00\uC8FD, \uC816\uC744 \uC5BB\uC5B4\uC694."}),ee("aurora","\uC624\uB85C\uB77C","nature",3,[["draw",2]],{r:"\uB0A8\uADF9\uACFC \uBD81\uADF9 \uB458\uB808",f:"\uD0DC\uC591\uC5D0\uC11C \uB0A0\uC544\uC628 \uC544\uC8FC \uC791\uC740 \uC54C\uAC31\uC774\uAC00 \uACF5\uAE30\uC640 \uBD80\uB52A\uCCD0 \uBC24\uD558\uB298\uC5D0 \uBE5B\uB098\uB294 \uCEE4\uD2BC\uC744 \uB9CC\uB4E4\uC5B4\uC694."}),ee("blizzard","\uB208\uBCF4\uB77C","nature",6,[["weather","cold"],["freeze","foes"],["dmg",1,"foes"]],{r:"\uB0A8\uADF9",f:"\uB0A8\uADF9\uC5D0\uC11C\uB294 \uC13C \uBC14\uB78C\uC5D0 \uB208\uC774 \uD769\uB0A0\uB824 \uBC14\uB85C \uC55E\uB3C4 \uBCF4\uC774\uC9C0 \uC54A\uC744 \uB54C\uAC00 \uC788\uC5B4\uC694."})];oi.alpine=[ct("pika","\uC6B0\uB294\uD1A0\uB07C",1,1,2,1,"plant",{...nt("cold"),play:[["heal",1,"me"]],r:"\uD788\uB9D0\uB77C\uC57C\xB7\uD2F0\uBCA0\uD2B8",f:"\uC5EC\uB984\uC5D0 \uD480\uC744 \uBAA8\uC544 \uB9D0\uB824 \uB450\uC5C8\uB2E4\uAC00 \uACA8\uC6B8 \uBA39\uC774\uB85C \uC368\uC694. \uD1A0\uB07C\uC758 \uCE5C\uCC99\uC774\uC5D0\uC694."}),ct("chinchilla","\uCE5C\uCE60\uB77C",2,2,2,1,"plant",{...nt("cold"),...Jt("shell"),r:"\uC548\uB370\uC2A4\uC0B0\uB9E5",f:"\uD138\uAD6C\uBA4D \uD558\uB098\uC5D0\uC11C \uC218\uC2ED \uAC00\uB2E5\uC774 \uB098\uC640 \uD138\uC774 \uC544\uC8FC \uBE7D\uBE7D\uD574\uC694. \uB192\uC740 \uC0B0\uC758 \uCD94\uC6B4 \uBC24\uC744 \uACAC\uB38C\uC694."}),ct("alpaca","\uC54C\uD30C\uCE74",2,2,3,2,"plant",{...nt("cold"),play:[["if","cloth",[["buff",1,1,"self"]]]],r:"\uD398\uB8E8\xB7\uBCFC\uB9AC\uBE44\uC544",f:"\uAC00\uBCCD\uACE0 \uB530\uB73B\uD55C \uD138\uC744 \uC5BB\uC73C\uB824\uACE0 \uAE38\uB7EC\uC694. \uC774 \uD138\uB85C \uD310\uCD08\uC640 \uBAA8\uC790\uB97C \uB9CC\uB4E4\uC5B4\uC694."}),ct("llama","\uB77C\uB9C8",3,3,5,3,"plant",{...nt("cold"),play:[["draw",1]],r:"\uD398\uB8E8\xB7\uBCFC\uB9AC\uBE44\uC544",f:"\uC0B0\uAE38\uC5D0\uC11C \uC9D0\uC744 \uB098\uB974\uB294 \uC548\uB370\uC2A4\uC758 \uC77C\uAFBC\uC774\uC5D0\uC694. \uD654\uAC00 \uB098\uBA74 \uCE68\uC744 \uBC49\uC5B4\uC694."}),ct("vicuna","\uBE44\uCFE0\uB0D0",3,3,3,2,"plant",{...nt("cold"),...Jt("rush"),r:"\uC548\uB370\uC2A4\uC0B0\uB9E5",f:"\uD54F\uC18D\uC5D0 \uC0B0\uC18C\uB97C \uB098\uB974\uB294 \uD798\uC774 \uC88B\uC544\uC11C \uACF5\uAE30\uAC00 \uC801\uC740 \uB192\uC740 \uACF3\uC5D0\uC11C\uB3C4 \uBE68\uB9AC \uB2EC\uB824\uC694."}),ct("redpanda","\uB808\uC11C\uD310\uB2E4",3,2,5,2,"plant",{...nt("cold rain"),...Jt("hide"),r:"\uD788\uB9D0\uB77C\uC57C",f:"\uC11C\uB298\uD55C \uC0B0\uC18D \uB300\uB098\uBB34 \uC232\uC5D0 \uC0B4\uC544\uC694. \uBD81\uC2AC\uBD81\uC2AC\uD55C \uAF2C\uB9AC\uB97C \uC774\uBD88\uCC98\uB7FC \uB36E\uACE0 \uC790\uC694."}),ct("ibex","\uC544\uC774\uBCA1\uC2A4",3,4,4,3,"plant",{...nt("cold"),r:"\uC54C\uD504\uC2A4\uC0B0\uB9E5",f:"\uBC1C\uAD7D \uAC00\uC6B4\uB370\uAC00 \uB9D0\uB791\uD574\uC11C \uBBF8\uB044\uB7EC\uC9C0\uC9C0 \uC54A\uC544\uC694. \uAE4E\uC544\uC9C0\uB978 \uC808\uBCBD\uB3C4 \uC624\uB974\uB0B4\uB824\uC694."}),ct("ethiopianwolf","\uC5D0\uD2F0\uC624\uD53C\uC544\uB291\uB300",3,4,2,2,"meat",{...nt("cold"),eat:[["buff",1,1,"self"]],r:"\uC5D0\uD2F0\uC624\uD53C\uC544\uACE0\uC6D0",f:"\uD574\uBC1C 3,000m\uAC00 \uB118\uB294 \uB192\uC740 \uCD08\uC6D0\uC5D0\uC11C \uB545\uC18D \uC950\uB97C \uC0AC\uB0E5\uD574\uC694. 500\uB9C8\uB9AC\uCBE4\uBC16\uC5D0 \uB0A8\uC9C0 \uC54A\uC558\uC5B4\uC694."}),ct("spectacledbear","\uC548\uACBD\uACF0",5,4,6,3,"plant meat",{...nt("cold rain"),turn:[["heal",2,"self"]],r:"\uC548\uB370\uC2A4\uC0B0\uB9E5",f:"\uB208 \uB458\uB808\uC5D0 \uC548\uACBD\uC744 \uC4F4 \uAC83 \uAC19\uC740 \uBB34\uB2AC\uAC00 \uC788\uC5B4\uC694. \uB0A8\uC544\uBA54\uB9AC\uCE74\uC5D0 \uC0AC\uB294 \uD558\uB098\uBFD0\uC778 \uACF0\uC774\uC5D0\uC694."}),ct("condor","\uC548\uB370\uC2A4\uCF58\uB3C4\uB974",5,4,5,3,"",{...nt("cold"),play:[["kill",1,"foeU"]],r:"\uC548\uB370\uC2A4\uC0B0\uB9E5",f:"\uB0A0\uAC1C\uB97C \uD3B4\uBA74 3m\uAC00 \uB118\uC5B4\uC694. \uC8FD\uC740 \uB3D9\uBB3C\uC744 \uBA39\uC5B4 \uCE58\uC6CC \uC0B0\uC744 \uAE68\uB057\uD558\uAC8C \uD574\uC694."}),ct("snowleopard","\uB208\uD45C\uBC94",5,5,4,3,"meat",{...nt("cold"),...Jt("hide"),r:"\uD788\uB9D0\uB77C\uC57C\xB7\uD2F0\uBCA0\uD2B8",f:"\uAD75\uACE0 \uAE34 \uAF2C\uB9AC\uB85C \uC808\uBCBD\uC5D0\uC11C \uADE0\uD615\uC744 \uC7A1\uACE0, \uC798 \uB54C\uB294 \uBAB8\uC744 \uAC10\uC2F8 \uCD94\uC704\uB97C \uB9C9\uC544\uC694."}),ct("yak","\uC57C\uD06C",6,5,8,4,"plant",{...nt("cold"),...Jt("guard"),r:"\uD2F0\uBCA0\uD2B8\xB7\uB124\uD314",f:"\uBC14\uB2E5\uAE4C\uC9C0 \uB298\uC5B4\uC9C4 \uAE34 \uD138\uB85C \uCD94\uC704\uB97C \uB9C9\uC544\uC694. \uC816\uACFC \uD138, \uACE0\uAE30\uB97C \uC8FC\uACE0 \uC9D0\uB3C4 \uB0A0\uB77C\uC694."}),Ie("quinoa","\uD034\uB178\uC544",1,3,{...nt("cold dry"),die:[["draw",1]],r:"\uD398\uB8E8\xB7\uBCFC\uB9AC\uBE44\uC544",f:"\uB192\uACE0 \uBA54\uB9C8\uB978 \uB545\uC5D0\uC11C\uB3C4 \uC798 \uC790\uB77C\uC694. \uC548\uB370\uC2A4 \uC0AC\uB78C\uB4E4\uC774 \uC218\uCC9C \uB144 \uB3D9\uC548 \uBA39\uC5B4 \uC628 \uACE1\uC2DD\uC774\uC5D0\uC694."}),Ie("potato","\uAC10\uC790",2,3,{...nt("cold"),turn:[["heal",2,"me"]],r:"\uD398\uB8E8\xB7\uBCFC\uB9AC\uBE44\uC544",f:"\uC6D0\uB798 \uACE0\uD5A5\uC774 \uC548\uB370\uC2A4 \uACE0\uC0B0 \uC9C0\uC5ED\uC774\uC5D0\uC694. \uC11C\uB298\uD55C \uACF3\uC5D0\uC11C \uC798 \uC790\uB77C\uC11C \uC628 \uC138\uACC4\uB85C \uD37C\uC84C\uC5B4\uC694."}),Ie("edelweiss","\uC5D0\uB378\uBC14\uC774\uC2A4",3,4,{...nt("cold"),end:[["buff",0,1,"allies"]],r:"\uC54C\uD504\uC2A4\uC0B0\uB9E5",f:"\uD558\uC580 \uC19C\uD138\uC774 \uAF43\uACFC \uC78E\uC744 \uB36E\uACE0 \uC788\uC5B4 \uB192\uC740 \uC0B0\uC758 \uAC15\uD55C \uD587\uBCD5\uACFC \uCD94\uC704\uB97C \uB9C9\uC544 \uC918\uC694."}),sn("poncho","\uD310\uCD08",3,4,"cold heat",{play:[["buff",0,2,"rand"]],r:"\uD398\uB8E8\xB7\uBCFC\uB9AC\uBE44\uC544",f:"\uCC9C \uAC00\uC6B4\uB370 \uAD6C\uBA4D\uC5D0 \uBA38\uB9AC\uB97C \uB123\uC5B4 \uC785\uC5B4\uC694. \uB0AE\uACFC \uBC24\uC758 \uAE30\uC628 \uCC28\uAC00 \uCEE4\uC11C \uC27D\uAC8C \uAC78\uCE58\uACE0 \uBC97\uAE30 \uC88B\uC544\uC694."}),sn("chuba","\uD2F0\uBCA0\uD2B8 \uCD94\uBC14",2,3,"cold heat",{r:"\uD2F0\uBCA0\uD2B8\uACE0\uC6D0",f:"\uC18C\uB9E4\uAC00 \uAE34 \uB450\uAEBC\uC6B4 \uC637\uC774\uC5D0\uC694. \uB0AE\uC5D0 \uB354\uC6B0\uBA74 \uD55C\uCABD \uC18C\uB9E4\uB97C \uBC97\uC5B4 \uD5C8\uB9AC\uC5D0 \uBB36\uACE0, \uBC24\uC5D0\uB294 \uC774\uBD88\uCC98\uB7FC \uB36E\uC5B4\uC694."}),Rn("stonehouse","\uC548\uB370\uC2A4 \uB3CC\uC9D1",4,"cold",{turn:[["buff",0,1,"allies"]],r:"\uD398\uB8E8",f:"\uB192\uC740 \uC0B0\uC740 \uB098\uBB34\uAC00 \uC798 \uC790\uB77C\uC9C0 \uC54A\uC544 \uB3CC\uACFC \uD759\uC73C\uB85C \uBCBD\uC744 \uC313\uACE0 \uD480\uB85C \uC9C0\uBD95\uC744 \uB36E\uC5B4\uC694."}),Rn("reedisland","\uAC08\uB300\uC12C \uC9D1",3,"cold rain",{play:[["draw",1]],turn:[["heal",1,"me"]],r:"\uD398\uB8E8 \uD2F0\uD2F0\uCE74\uCE74\uD638",f:"\uC6B0\uB85C\uC2A4 \uC0AC\uB78C\uB4E4\uC740 \uD1A0\uD1A0\uB77C\uB77C\uB294 \uAC08\uB300\uB97C \uC5EE\uC5B4 \uD638\uC218 \uC704\uC5D0 \uC12C\uACFC \uC9D1, \uBC30\uB97C \uB9CC\uB4E4\uC5B4 \uC0B4\uC544\uC694."}),ee("chuno","\uCD94\uB1E8","food",1,[["heal",4,"any"]],{r:"\uD398\uB8E8\xB7\uBCFC\uB9AC\uBE44\uC544",f:"\uCD94\uC6B4 \uBC24\uC5D0 \uC5BC\uB9AC\uACE0 \uB0AE \uD587\uBCD5\uC5D0 \uB9D0\uB9AC\uAE30\uB97C \uB418\uD480\uC774\uD574 \uB9CC\uB4E0 \uAC10\uC790\uC608\uC694. \uBA87 \uB144 \uB3D9\uC548 \uB450\uACE0 \uBA39\uC744 \uC218 \uC788\uC5B4\uC694."}),ee("buttertea","\uBC84\uD130\uCC28","food",2,[["buff",2,3,"ally"]],{r:"\uD2F0\uBCA0\uD2B8\uACE0\uC6D0",f:"\uCC3B\uBB3C\uC5D0 \uC57C\uD06C \uC816\uC73C\uB85C \uB9CC\uB4E0 \uBC84\uD130\uC640 \uC18C\uAE08\uC744 \uB123\uC5B4 \uB9C8\uC154\uC694. \uCD94\uC6B4 \uACE0\uC6D0\uC5D0\uC11C \uD798\uC744 \uB0B4\uAC8C \uD574 \uC918\uC694."}),ee("intiraymi","\uC778\uD2F0 \uB77C\uC774\uBBF8","life",5,[["buff",1,2,"allies"],["heal",3,"me"]],{r:"\uD398\uB8E8 \uCFE0\uC2A4\uCF54",f:"\uC789\uCE74 \uC0AC\uB78C\uB4E4\uC774 \uD0DC\uC591\uC5D0 \uAC10\uC0AC\uD558\uB358 \uCD95\uC81C\uC608\uC694. \uB0A8\uBC18\uAD6C\uC5D0\uC11C \uB0AE\uC774 \uAC00\uC7A5 \uC9E7\uC740 6\uC6D4\uC5D0 \uC5F4\uB824\uC694."}),ee("springall","\uB298 \uBD04 \uB0A0\uC528","nature",3,[["clear"],["heal",2,"allies"],["draw",1]],{r:"\uC5D0\uCF70\uB3C4\uB974 \uD0A4\uD1A0",f:"\uC801\uB3C4 \uBD80\uADFC\uC740 \uB365\uC9C0\uB9CC \uB192\uC740 \uACF3\uC740 \uC77C \uB144 \uB0B4\uB0B4 \uBD04\uCC98\uB7FC \uC11C\uB298\uD574\uC694. \uADF8\uB798\uC11C \uB192\uC740 \uACF3\uC5D0 \uB3C4\uC2DC\uAC00 \uC0DD\uACBC\uC5B4\uC694."})];oi.common=[ct("earthworm","\uC9C0\uB801\uC774",1,1,1,1,"",{bug:1,...nt("rain"),die:[["draw",1]],r:"\uC138\uACC4 \uACF3\uACF3",f:"\uB5A8\uC5B4\uC9C4 \uC78E\uACFC \uD759\uC744 \uBA39\uACE0 \uAE30\uB984\uC9C4 \uB625\uC744 \uB204\uC5B4 \uB545\uC744 \uC0B4\uB824\uC694."}),ct("sparrow","\uCC38\uC0C8",1,2,1,1,"bug plant",{r:"\uC138\uACC4 \uACF3\uACF3",f:"\uC0AC\uB78C\uC774 \uC0AC\uB294 \uB9C8\uC744 \uAC00\uAE4C\uC774\uC5D0\uC11C \uBC8C\uB808\uC640 \uACE1\uC2DD\uC744 \uBA39\uC73C\uBA70 \uC0B4\uC544\uC694."}),ct("chicken","\uB2ED",2,1,3,1,"bug plant",{turn:[["heal",1,"me"]],r:"\uC138\uACC4 \uACF3\uACF3",f:"\uC0AC\uB78C\uC774 \uAC00\uC7A5 \uB9CE\uC774 \uAE30\uB974\uB294 \uC0C8\uC608\uC694. \uB2EC\uAC40\uACFC \uACE0\uAE30\uB97C \uC918\uC694."}),ct("dog","\uAC1C",2,2,3,2,"",{...Jt("guard"),r:"\uC138\uACC4 \uACF3\uACF3",f:"\uC0AC\uB78C\uACFC \uAC00\uC7A5 \uC624\uB798 \uD568\uAED8 \uC0B0 \uB3D9\uBB3C\uC774\uC5D0\uC694. \uC9D1\uACFC \uAC00\uCD95\uC744 \uC9C0\uCF1C \uC654\uC5B4\uC694."}),ct("cat","\uACE0\uC591\uC774",3,3,3,2,"meat bug fish",{...Jt("hide"),r:"\uC138\uACC4 \uACF3\uACF3",f:"\uACE1\uC2DD \uCC3D\uACE0\uC758 \uC950\uB97C \uC7A1\uC544 \uC8FC\uBA74\uC11C \uC0AC\uB78C\uACFC \uAC00\uAE4C\uC6CC\uC84C\uC5B4\uC694."}),ct("goat","\uC5FC\uC18C",3,3,4,2,"plant",{...nt("heat dry"),r:"\uC138\uACC4 \uACF3\uACF3",f:"\uAC70\uCE5C \uD480\uACFC \uB098\uBB47\uC78E\uB3C4 \uC798 \uBA39\uC5B4\uC11C \uBA54\uB9C8\uB978 \uACF3\uC5D0\uC11C\uB3C4 \uAE30\uB97C \uC218 \uC788\uC5B4\uC694."}),ct("horse","\uB9D0",4,4,3,3,"plant",{...Jt("rush"),r:"\uC138\uACC4 \uACF3\uACF3",f:"\uB113\uC740 \uCD08\uC6D0\uC744 \uBE60\uB974\uAC8C \uB2EC\uB824\uC694. \uC624\uB7AB\uB3D9\uC548 \uC0AC\uB78C\uC758 \uD0C8\uAC83\uC774\uC5C8\uC5B4\uC694."}),ct("cow","\uC18C",5,3,7,4,"plant",{turn:[["heal",2,"me"]],r:"\uC138\uACC4 \uACF3\uACF3",f:"\uD480\uC744 \uBA39\uACE0 \uB418\uC0C8\uAE40\uC9C8\uC744 \uD574\uC694. \uBC2D\uC744 \uAC08\uACE0 \uC816\uACFC \uACE0\uAE30\uB97C \uC918\uC694."}),ct("seaturtle","\uBC14\uB2E4\uAC70\uBD81",4,2,6,3,"plant fish",{...nt("heat rain"),...Jt("shell"),r:"\uC138\uACC4\uC758 \uB530\uB73B\uD55C \uBC14\uB2E4",f:"\uD0DC\uC5B4\uB09C \uBC14\uB2F7\uAC00\uB85C \uB3CC\uC544\uC640 \uC54C\uC744 \uB0B3\uC544\uC694. \uBE44\uB2D0\uBD09\uC9C0\uB97C \uBA39\uC774\uB85C \uC798\uBABB \uC54C\uACE0 \uBA39\uAE30\uB3C4 \uD574\uC694."}),ct("bluewhale","\uB300\uC655\uACE0\uB798",9,8,12,4,"fish",{...nt("cold heat rain"),...Jt("guard"),r:"\uC138\uACC4\uC758 \uBC14\uB2E4",f:"\uC9C0\uAD6C\uC5D0\uC11C \uAC00\uC7A5 \uD070 \uB3D9\uBB3C\uC774\uC5D0\uC694. \uC544\uC8FC \uC791\uC740 \uD06C\uB9B4\uC744 \uD558\uB8E8\uC5D0 \uBA87 \uD1A4\uC529 \uBA39\uC5B4\uC694."}),{id:"mushroom",n:"\uBC84\uC12F",t:"fungi",cost:2,a:0,h:3,size:1,eats:[],...nt("rain"),dead:[["heal",1,"me"],["buff",0,1,"self"]],r:"\uC138\uACC4 \uACF3\uACF3",f:"\uC2DD\uBB3C\uC774 \uC544\uB2C8\uB77C \uADE0\uB958\uC608\uC694. \uC8FD\uC740 \uB098\uBB34\uC640 \uB3D9\uBB3C\uC744 \uBD84\uD574\uD574\uC11C \uB2E4\uC2DC \uD759\uC758 \uC591\uBD84\uC73C\uB85C \uB3CC\uB824\uC918\uC694."},Ie("dandelion","\uBBFC\uB4E4\uB808",1,2,{...nt("cold"),die:[["summon","sprout",1]],r:"\uC138\uACC4 \uACF3\uACF3",f:"\uC19C\uD138 \uB2EC\uB9B0 \uC528\uC557\uC774 \uBC14\uB78C\uC744 \uD0C0\uACE0 \uBA40\uB9AC \uB0A0\uC544\uAC00\uC694."}),Ie("wheat","\uBC00",3,4,{...nt("dry"),turn:[["heal",1,"me"]],end:[["buff",1,0,"randAnimal"]],r:"\uC138\uACC4 \uACF3\uACF3",f:"\uBCBC\uBCF4\uB2E4 \uBB3C\uC774 \uC801\uC5B4\uB3C4 \uC798 \uC790\uB77C\uC694. \uBE75\uACFC \uBA74\uC758 \uC7AC\uB8CC\uC608\uC694."}),sn("strawhat","\uBC00\uC9DA\uBAA8\uC790",1,1,"heat dry",{r:"\uC138\uACC4 \uACF3\uACF3",f:"\uB113\uC740 \uCC59\uC774 \uC5BC\uAD74\uACFC \uBAA9\uC5D0 \uADF8\uB298\uC744 \uB9CC\uB4E4\uC5B4 \uC918\uC694."}),sn("raincoat","\uBE44\uC637\uACFC \uC7A5\uD654",1,1,"rain",{r:"\uC138\uACC4 \uACF3\uACF3",f:"\uBB3C\uC774 \uC2A4\uBA70\uB4E4\uC9C0 \uC54A\uB294 \uCC9C\uC73C\uB85C \uB9CC\uB4E4\uC5B4 \uBAB8\uC774 \uC816\uC9C0 \uC54A\uAC8C \uD574\uC694."}),sn("mittens","\uD138\uC7A5\uAC11\uACFC \uBAA9\uB3C4\uB9AC",1,1,"cold",{r:"\uC138\uACC4 \uACF3\uACF3",f:"\uD138\uC2E4 \uC0AC\uC774\uC5D0 \uAC07\uD78C \uACF5\uAE30\uAC00 \uBAB8\uC758 \uC5F4\uC774 \uBE60\uC838\uB098\uAC00\uB294 \uAC83\uC744 \uB9C9\uC544 \uC918\uC694."}),ee("bread","\uBE75","food",1,[["heal",3,"any"]],{r:"\uC138\uACC4 \uACF3\uACF3",f:"\uBC00\uAC00\uB8E8\uB97C \uBC18\uC8FD\uD574 \uAD6C\uC6B4 \uC74C\uC2DD\uC774\uC5D0\uC694. \uB098\uB77C\uB9C8\uB2E4 \uBAA8\uC591\uACFC \uB9DB\uC774 \uB2EC\uB77C\uC694."}),ee("worldmap","\uC138\uACC4 \uC9C0\uB3C4","life",3,[["draw",2]],{r:"\uC138\uACC4",f:"\uB465\uADFC \uC9C0\uAD6C\uB97C \uD3C9\uD3C9\uD558\uAC8C \uD3BC\uCE5C \uADF8\uB9BC\uC774\uC5D0\uC694. \uC704\uB3C4\uB97C \uBCF4\uBA74 \uADF8\uACF3\uC758 \uAE30\uD6C4\uB97C \uC9D0\uC791\uD560 \uC218 \uC788\uC5B4\uC694."}),ee("planting","\uB098\uBB34 \uC2EC\uAE30","life",2,[["summon","sprout",2]],{r:"\uC138\uACC4",f:"\uC232\uC740 \uC774\uC0B0\uD654 \uD0C4\uC18C\uB97C \uBE68\uC544\uB4E4\uC774\uACE0 \uB3D9\uBB3C\uC5D0\uAC8C \uC9D1\uC774 \uB418\uC5B4 \uC918\uC694."}),ee("lightning","\uBC88\uAC1C","nature",2,[["dmg",3,"foe"]],{r:"\uC138\uACC4",f:"\uAD6C\uB984 \uC18D\uC5D0 \uC313\uC778 \uC804\uAE30\uAC00 \uD55C\uAEBC\uBC88\uC5D0 \uD750\uB974\uBA70 \uBC88\uCA4D\uC774\uB294 \uAC70\uC608\uC694."}),ee("typhoon","\uD0DC\uD48D","nature",6,[["dmg",3,"foes"],["weather","rain"]],{r:"\uB3D9\uC544\uC2DC\uC544",f:"\uB530\uB73B\uD55C \uBC14\uB2E4\uC5D0\uC11C \uC0DD\uAE34 \uAC70\uB300\uD55C \uBE44\uBC14\uB78C\uC774\uC5D0\uC694. \uC9C0\uC5ED\uC5D0 \uB530\uB77C \uD5C8\uB9AC\uCF00\uC778, \uC0AC\uC774\uD074\uB860\uC774\uB77C\uACE0 \uBD88\uB7EC\uC694."}),ee("heatwave","\uD3ED\uC5FC","nature",2,[["weather","heat"],["dmg",1,"foe"]],{r:"\uC138\uACC4",f:"\uBAB9\uC2DC \uB354\uC6B4 \uB0A0\uC774 \uC774\uC5B4\uC9C0\uB294 \uAC70\uC608\uC694. \uADF8\uB298\uC5D0\uC11C \uC26C\uACE0 \uBB3C\uC744 \uC790\uC8FC \uB9C8\uC154\uC57C \uD574\uC694."}),ee("coldwave","\uD55C\uD30C","nature",2,[["weather","cold"],["freeze","randFoe"]],{r:"\uC138\uACC4",f:"\uAE30\uC628\uC774 \uAC11\uC790\uAE30 \uB69D \uB5A8\uC5B4\uC9C0\uB294 \uAC70\uC608\uC694. \uC637\uC744 \uC5EC\uB7EC \uACB9 \uC785\uC73C\uBA74 \uB530\uB73B\uD574\uC694."}),ee("drought","\uAC00\uBB44","nature",2,[["weather","dry"],["dmg",2,"randFoe"]],{r:"\uC138\uACC4",f:"\uC624\uB7AB\uB3D9\uC548 \uBE44\uAC00 \uC624\uC9C0 \uC54A\uC544 \uBB3C\uC774 \uBAA8\uC790\uB77C\uB294 \uAC70\uC608\uC694. \uB18D\uC791\uBB3C\uC774 \uB9D0\uB77C \uBC84\uB824\uC694."}),ee("clearsky","\uB9D1\uC740 \uD558\uB298","nature",1,[["clear"],["draw",1]],{r:"\uC138\uACC4",f:"\uD558\uB298\uC5D0 \uAD6C\uB984\uC774 \uC801\uACE0 \uD587\uBCD5\uC774 \uC798 \uB4DC\uB294 \uB0A0\uC528\uC608\uC694."})];oi.token=[Ie("sprout","\uC5B4\uB9B0 \uB098\uBB34",1,2,{...nt("heat rain"),r:"\uC138\uACC4 \uACF3\uACF3",f:"\uD587\uBE5B\uACFC \uBB3C, \uACF5\uAE30\uB85C \uC2A4\uC2A4\uB85C \uC591\uBD84\uC744 \uB9CC\uB4DC\uB294 \uC0DD\uC0B0\uC790\uC608\uC694."}),ct("fawn","\uC0C8\uB07C \uC21C\uB85D",1,1,2,1,"plant",{...nt("cold"),r:"\uBD81\uC720\uB7FD\xB7\uC2DC\uBCA0\uB9AC\uC544",f:"\uD0DC\uC5B4\uB09C \uC9C0 \uD55C \uC2DC\uAC04\uCBE4\uC774\uBA74 \uC77C\uC5B4\uC11C\uC11C \uC5B4\uBBF8\uB97C \uB530\uB77C \uAC78\uC5B4\uC694."}),ee("tailwind","\uC21C\uD48D","nature",0,[["sun",2]],{r:"\uC138\uACC4",f:"\uAC00\uB294 \uCABD\uC73C\uB85C \uBD80\uB294 \uBC14\uB78C\uC774\uC5D0\uC694. \uB098\uC911\uC5D0 \uC2DC\uC791\uD558\uB294 \uCABD\uC774 \uBC1B\uC544\uC694."})];var j={},dn=[];for(let i of["tropic","arid","temperate","taiga","polar","alpine","common","token"])for(let t of oi[i]){if(t.c=i,j[t.id])throw new Error("\uACB9\uCE5C \uCE74\uB4DC "+t.id);t.kw||=[],t.res||=[],j[t.id]=t,i!=="token"&&dn.push(t.id)}var rn=i=>i==="animal"||i==="plant"||i==="fungi",Fa={animal:"\uB3D9\uBB3C",plant:"\uC2DD\uBB3C",fungi:"\uADE0\uB958",cloth:"\uC637",house:"\uC9D1",food:"\uC74C\uC2DD",life:"\uC0DD\uD65C",nature:"\uC790\uC5F0"},li={heat:{n:"\uB354\uC704",set:"\uBB34\uB354\uC704",say:"\uB108\uBB34 \uB354\uC6CC\uC694"},cold:{n:"\uCD94\uC704",set:"\uAC15\uCD94\uC704",say:"\uB108\uBB34 \uCD94\uC6CC\uC694"},rain:{n:"\uD070\uBE44",set:"\uD070\uBE44",say:"\uD760\uBED1 \uC816\uC5B4\uC694"},dry:{n:"\uAC00\uBB44",set:"\uAC00\uBB44",say:"\uBAA9\uC774 \uB9D0\uB77C\uC694"}},Pi={guard:{n:"\uC9C0\uD0B4\uC774",d:"\uC0C1\uB300\uB294 \uC9C0\uD0B4\uC774\uBD80\uD130 \uACF5\uACA9\uD574\uC57C \uD574\uC694."},rush:{n:"\uC7AC\uBE60\uB984",d:"\uB098\uC624\uC790\uB9C8\uC790 \uACF5\uACA9\uD560 \uC218 \uC788\uC5B4\uC694."},hide:{n:"\uC228\uAE30",d:"\uBA3C\uC800 \uACF5\uACA9\uD558\uAE30 \uC804\uC5D0\uB294 \uC0C1\uB300\uAC00 \uACE0\uB97C \uC218 \uC5C6\uC5B4\uC694."},poison:{n:"\uB3C5",d:"\uD53C\uD574\uB97C \uC900 \uB3D9\uBB3C\uACFC \uC2DD\uBB3C\uC744 \uC4F0\uB7EC\uB728\uB824\uC694."},shell:{n:"\uBC29\uD328",d:"\uCC98\uC74C \uBC1B\uB294 \uD53C\uD574\uB97C \uD55C \uBC88 \uB9C9\uC544\uC694."},thorn:{n:"\uAC00\uC2DC",d:"\uB098\uB97C \uACF5\uACA9\uD55C \uC0C1\uB300\uC5D0\uAC8C \uD53C\uD574\uB97C 1 \uB354 \uC918\uC694."}},Kt={hp:25,deck:24,copies:2,board:6,hand:9,sun0:2,sunMax:10,wTurns:4,powerCost:2};function gp(i){let t=i.rng=i.rng+1831565813|0;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}var os=(i,t)=>Math.floor(gp(i)*t);function xp(i,t){for(let e=t.length-1;e>0;e--){let n=os(i,e+1);[t[e],t[n]]=[t[n],t[e]]}return t}function ks({seed:i,decks:t,climates:e,names:n=["\uB098","\uC0C1\uB300"],first:s=null,mull:r=!1}){let a={rng:i|0,turn:0,cur:0,over:!1,win:-1,weather:null,uid:1,P:[],ev:[]};for(let o=0;o<2;o++)a.P.push({clim:e[o],name:n[o],hp:Kt.hp,max:Kt.hp,armor:0,sun:0,sunMax:Kt.sun0-1,hand:[],deck:xp(a,t[o].slice()),board:[],cloth:null,house:null,pow:!1,turns:0,tired:0,st:{eat:0,saved:0,chill:0,played:[],web:[],dmg:0}});a.cur=s===null?os(a,2):s,a.first=a.cur;for(let o=0;o<2;o++){let l=a.P[o],c=o===a.cur?4:5,f=0;for(let u=0;u<c;u++)j[l.deck[l.deck.length-1-u]].cost<=2&&f++;for(let u=0;f<2&&u<l.deck.length-c;u++)if(j[l.deck[u]].cost<=2){for(let h=l.deck.length-c;h<l.deck.length;h++)if(j[l.deck[h]].cost>2){[l.deck[u],l.deck[h]]=[l.deck[h],l.deck[u]],f++;break}}for(let u=0;u<c;u++)l.hand.push({k:a.uid++,id:l.deck.pop()});o!==a.cur&&l.hand.push({k:a.uid++,id:"tailwind"})}return r?(a.mull=[!1,!1],a.mr=[i^1540483477|0,i^461845907|0]):_c(a),a}function Ii(i){let t={...i,ev:[],mull:i.mull&&i.mull.slice(),mr:i.mr&&i.mr.slice(),weather:i.weather&&{...i.weather}};return t.P=i.P.map(e=>({...e,hand:e.hand.slice(),deck:e.deck.slice(),board:e.board.map(n=>({...n,kw:n.kw.slice(),res:n.res})),st:{...e.st,played:e.st.played.slice(),web:e.st.web.slice()}})),t}var Zt=(i,t)=>{i.ev.push(t)},In=(i,t)=>{for(let e=0;e<2;e++){let n=i.P[e].board.find(s=>s.u===t);if(n)return[n,e]}return[null,-1]},Un=(i,t)=>i.kw.includes(t),Mu=(i,t)=>{i.kw=i.kw.filter(e=>e!==t)};function ci(i,t){let e=j[i.id],n=j[t.id];return e.t!=="animal"||!e.eats.length||t.id===i.id?!1:n.t==="plant"?e.eats.includes("plant")&&!n.big:n.t!=="animal"?!1:n.fish?(e.eats.includes("fish")||e.eats.includes("meat"))&&n.size<=e.size:n.bug?(e.eats.includes("bug")||e.eats.includes("meat"))&&n.size<=e.size&&!e.bug:e.eats.includes("meat")&&n.size<e.size}var ka=(i,t)=>i.P[t].board.filter(e=>Un(e,"guard")&&!Un(e,"hide")),Fn=(i,t)=>t.a>0&&!t.done&&!t.fz&&(!t.sick||Un(t,"rush"));function Os(i,t){let e=1-i.cur,n=ka(i,e);return n.length?n.map(s=>s.u):[...i.P[e].board.filter(s=>!Un(s,"hide")).map(s=>s.u),"h"+e]}var Su=["foe","foeU","ally","any"];function mc(i){for(let t of i||[]){if(t[0]==="if")continue;let e=t[t.length-1];if(Su.includes(e))return{to:e,op:t}}return null}function Yn(i,t,e){let n=mc(e);if(!n)return null;let s=i.P[t].board.map(a=>a.u),r=i.P[1-t].board.filter(a=>!Un(a,"hide"));return n.op[0]==="kill"&&(r=r.filter(a=>j[a.id].t==="animal"&&j[a.id].size<=n.op[1])),r=r.map(a=>a.u),n.to==="foeU"?r:n.to==="foe"?[...r,"h"+(1-t)]:n.to==="ally"?s:[...s,"h"+t]}function Li(i,t,e){let n=i.P[t],s=n.hand[e]&&j[n.hand[e].id];if(!s||i.over||i.mull||i.cur!==t||s.cost>n.sun)return!1;if(rn(s.t))return n.board.length<Kt.board;let r=Yn(i,t,s.play);return!(r&&!r.length||s.play&&s.play.every(a=>a[0]==="summon")&&n.board.length>=Kt.board)}function ls(i,t){let e=Nt[i.P[t].clim].power;return e.season?Us[(i.P[t].turns-1)%4].ops:e.ops}function Bs(i,t){let e=i.P[t];if(i.over||i.mull||i.cur!==t||e.pow||e.sun<Kt.powerCost)return!1;let n=ls(i,t),s=Yn(i,t,n);return!(s&&!s.length||n[0][0]==="summon"&&e.board.length>=Kt.board)}function wu(i,t,e){let n=i.P[t],s=n.deck.length-1;if(e){for(s=n.deck.length-1;s>=0&&j[n.deck[s]].t!==e;s--);s<0&&(s=n.deck.length-1)}if(s<0){n.tired++,Zt(i,{e:"tired",p:t,n:n.tired}),Oa(i,t,n.tired);return}let r=n.deck.splice(s,1)[0];if(n.hand.length>=Kt.hand){Zt(i,{e:"burn",p:t,id:r});return}let a={k:i.uid++,id:r};n.hand.push(a),Zt(i,{e:"draw",p:t,id:r,k:a.k})}function Oa(i,t,e,n){let s=i.P[t];if(e<=0||i.over)return;let r=Math.min(s.armor,e);s.armor-=r,s.hp-=e-r,i.P[1-t].st.dmg+=e,Zt(i,{e:"hurtH",p:t,n:e,block:r,hp:s.hp,armor:s.armor,src:n}),s.hp<=0&&(i.over=!0,i.win=1-t,Zt(i,{e:"over",win:i.win}))}function Ir(i,t,e,n,s){return n<=0?!1:Un(t,"shell")?(Mu(t,"shell"),Zt(i,{e:"shell",u:t.u}),!1):(t.h-=n,Zt(i,{e:"hurt",u:t.u,n,h:t.h,src:s}),!0)}function _p(i,t,e){let n=Math.min(e,t.m-t.h);n>0&&(t.h+=n,Zt(i,{e:"heal",u:t.u,n,h:t.h}))}function vp(i,t,e){let n=i.P[t],s=Math.min(e,n.max-n.hp);s>0&&(n.hp+=s,Zt(i,{e:"healH",p:t,n:s,hp:n.hp}))}function yp(i,t,e,n){t.a+=e,t.h+=n,t.m+=n,Zt(i,{e:"buff",u:t.u,a:e,h:n,na:t.a,nh:t.h})}function Tu(i,t,e,n,s){let r=i.P[t];if(r.board.length>=Kt.board)return null;let a=j[e],o={u:i.uid++,id:e,a:a.a,h:a.h,m:a.h,kw:a.kw.slice(),res:a.res,sick:!0,done:!1,fz:!1};return(n==null||n>r.board.length)&&(n=r.board.length),r.board.splice(n,0,o),Zt(i,{e:"summon",p:t,id:e,u:o.u,at:n,how:s,a:o.a,h:o.h,kw:o.kw.slice()}),o}function bp(i,t){t.fz=!0,Zt(i,{e:"freeze",u:t.u})}function gc(i,t,e,n){let s=i.P[t];return e.startsWith("w:")?!!i.weather&&i.weather.w===e.slice(2):e==="cloth"?!!s.cloth:e==="house"?!!s.house:e==="plant"?s.board.some(r=>j[r.id].t==="plant"):e==="animals"?s.board.some(r=>j[r.id].t==="animal"&&r!==n):!1}function Pn(i,t,e,n={}){let s=i.P[t],r=i.P[1-t],a=()=>s.board.filter(l=>j[l.id].t==="animal"&&l.h>0),o=l=>l.filter(c=>c.h>0);for(let l of e||[]){if(i.over)return;let c=l[0],f=l[l.length-1];if(c==="if"){gc(i,t,l[1],n.self)&&Pn(i,t,l[2],n);continue}if(c==="draw"){for(let d=0;d<l[1];d++)wu(i,t,l[2]);continue}if(c==="armor"){s.armor+=l[1],Zt(i,{e:"armor",p:t,n:l[1],armor:s.armor});continue}if(c==="sun"){s.sun=Math.min(Kt.sunMax,s.sun+l[1]),Zt(i,{e:"sun",p:t,sun:s.sun});continue}if(c==="weather"){i.weather={w:l[1],left:Kt.wTurns},Zt(i,{e:"weather",w:l[1],left:Kt.wTurns});continue}if(c==="clear"){i.weather&&(i.weather=null,Zt(i,{e:"weather",w:null}));continue}if(c==="summon"){for(let d=0;d<l[2];d++)Tu(i,t,l[1],n.at!=null?n.at+1:null,"fx");continue}let u=[],h=-1;if(f==="me")h=t;else if(f==="foeHero")h=1-t;else if(f==="self")n.self&&n.self.h>0&&(u=[n.self]);else if(f==="allies")u=o(s.board);else if(f==="animals")u=a();else if(f==="plants")u=s.board.filter(d=>j[d.id].t==="plant");else if(f==="foes")u=o(r.board);else if(f==="rand"){let d=o(s.board);d.length&&(u=[d[os(i,d.length)]])}else if(f==="randAnimal"){let d=a();d.length&&(u=[d[os(i,d.length)]])}else if(f==="randFoe"){let d=o(r.board);d.length&&(u=[d[os(i,d.length)]])}else if(Su.includes(f)){let d=n.tg;if(d==null)continue;if(typeof d=="string")h=+d[1];else{let[p]=In(i,d);p&&(u=[p])}}for(let d of u.slice()){let p=In(i,d.u)[1];c==="dmg"?Ir(i,d,p,l[1],"fx"):c==="heal"?_p(i,d,l[1]):c==="buff"?yp(i,d,l[1],l[2]):c==="freeze"?bp(i,d):c==="kill"&&(d.h=0,Zt(i,{e:"hurt",u:d.u,n:99,h:0,src:"kill"}))}h>=0&&(c==="dmg"?Oa(i,h,l[1],"fx"):c==="heal"&&vp(i,h,l[1])),Lr(i)}}function Lr(i){for(let t=0;t<20;t++){let e=[];for(let n=0;n<2;n++){let s=n?1-i.cur:i.cur;for(let r of i.P[s].board)r.h<=0&&e.push([r,s])}if(!e.length)return;for(let[n,s]of e)i.P[s].board=i.P[s].board.filter(r=>r!==n),Zt(i,{e:"die",u:n.u,p:s,id:n.id});for(let[n,s]of e){let r=j[n.id];if(r.die&&!i.over&&Pn(i,s,r.die,{self:n}),r.t!=="fungi")for(let a=0;a<2;a++)for(let o of i.P[a].board.slice()){let l=j[o.id];l.dead&&o.h>0&&!i.over&&(Zt(i,{e:"proc",u:o.u}),Pn(i,a,l.dead,{self:o}))}}}}var Mp=i=>i.house?j[i.house].res:[],Dr=(i,t,e)=>{let n=i.P[t];return!!n.cloth&&j[n.cloth].res.includes(e)},xc=(i,t,e,n)=>e.res.includes(n)||Mp(i.P[t]).includes(n);function _c(i){let t=i.P[i.cur];i.turn++,t.turns++,t.sunMax=Math.min(Kt.sunMax,t.sunMax+1),t.sun=t.sunMax,t.pow=!1;for(let e of t.board)e.sick=!1,e.done=!1;if(Zt(i,{e:"turn",p:i.cur,sun:t.sun,n:t.turns}),wu(i,i.cur),!i.over){t.house&&j[t.house].turn&&(Zt(i,{e:"houseProc",p:i.cur}),Pn(i,i.cur,j[t.house].turn));for(let e of t.board.slice()){let n=j[e.id];n.turn&&e.h>0&&!i.over&&(Zt(i,{e:"proc",u:e.u}),Pn(i,i.cur,n.turn,{self:e}))}Lr(i)}}function Sp(i){let t=i.cur,e=i.P[t];for(let n of e.board.slice()){let s=j[n.id];s.end&&n.h>0&&!i.over&&(Zt(i,{e:"proc",u:n.u}),Pn(i,t,s.end,{self:n}))}if(i.weather&&!i.over){let n=i.weather.w,s=e.board.filter(o=>!xc(i,t,o,n)),r=e.board.length-s.length,a=Dr(i,t,n);e.st.saved+=r+(a?1:0),e.st.chill+=s.length+(a?0:1),Zt(i,{e:"wx",p:t,w:n,bad:s.map(o=>o.u),ok:e.board.filter(o=>!s.includes(o)).map(o=>o.u),hero:a});for(let o of s)Ir(i,o,t,1,"wx");a||Oa(i,t,1,"wx"),Lr(i),i.weather&&--i.weather.left<=0?(i.weather=null,Zt(i,{e:"weather",w:null})):i.weather&&Zt(i,{e:"wleft",left:i.weather.left})}for(let n of e.board)n.fz&&(n.fz=!1,Zt(i,{e:"thaw",u:n.u}));i.over||(i.cur=1-t,_c(i))}function zs(i,t){if(i.over||!t)return!1;if(t.k==="mull")return!!i.mull&&(t.p===0||t.p===1)&&!i.mull[t.p]&&Array.isArray(t.x)&&new Set(t.x).size===t.x.length&&t.x.every(s=>Number.isInteger(s)&&i.P[t.p].hand[s]&&i.P[t.p].hand[s].id!=="tailwind");if(i.mull)return!1;let e=i.cur,n=i.P[e];if(t.k==="end")return!0;if(t.k==="play"){if(!Li(i,e,t.i))return!1;let s=j[n.hand[t.i].id],r=Yn(i,e,s.play);return r&&r.length?r.includes(t.tg):!0}if(t.k==="pow"){if(!Bs(i,e))return!1;let s=Yn(i,e,ls(i,e));return!s||s.includes(t.tg)}if(t.k==="atk"){let s=n.board.find(r=>r.u===t.u);return!!s&&Fn(i,s)&&Os(i,s).includes(t.tg)}return!1}function pn(i,t){if(i.ev=[],t.k==="quit")return i.over||(i.over=!0,i.win=1-t.p,i.quit=!0,Zt(i,{e:"over",win:i.win,quit:!0})),i.ev;if(!zs(i,t))return null;if(t.k==="mull"){let s=i.P[t.p],r={rng:i.mr[t.p]},a=[];for(let o of t.x.slice().sort((l,c)=>l-c))a.push(s.hand[o].id),s.hand[o]={k:9e3+t.p*100+o,id:s.deck.splice(os(r,s.deck.length),1)[0]};for(let o of a)s.deck.splice(os(r,s.deck.length+1),0,o);return i.mull[t.p]=!0,Zt(i,{e:"mull",p:t.p,x:t.x}),i.mull[0]&&i.mull[1]&&(i.mull=null,_c(i)),i.ev}let e=i.cur,n=i.P[e];if(t.k==="end")Sp(i);else if(t.k==="pow")n.sun-=Kt.powerCost,n.pow=!0,Zt(i,{e:"power",p:e,sun:n.sun,tg:t.tg}),Pn(i,e,ls(i,e),{tg:t.tg});else if(t.k==="play"){let s=n.hand.splice(t.i,1)[0],r=j[s.id];if(n.sun-=r.cost,r.c!=="token"&&n.st.played.push(r.id),Zt(i,{e:"play",p:e,id:r.id,k:s.k,i:t.i,sun:n.sun,tg:t.tg}),rn(r.t)){let a=Tu(i,e,r.id,t.at,"hand");r.play&&Pn(i,e,r.play,{self:a,tg:t.tg,at:n.board.indexOf(a)})}else r.t==="cloth"?(n.cloth=r.id,n.armor+=r.armor,Zt(i,{e:"cloth",p:e,id:r.id,armor:n.armor}),Pn(i,e,r.play,{})):r.t==="house"?(n.house=r.id,Zt(i,{e:"house",p:e,id:r.id}),Pn(i,e,r.play,{})):Pn(i,e,r.play,{tg:t.tg})}else if(t.k==="atk"){let s=n.board.find(o=>o.u===t.u),r=1-e;s.done=!0;let a=Un(s,"hide");if(a&&Mu(s,"hide"),typeof t.tg=="string")Zt(i,{e:"atk",u:s.u,tg:t.tg,show:a}),Oa(i,r,s.a,"atk");else{let o=i.P[r].board.find(c=>c.u===t.tg),l=ci(s,o);if(Zt(i,{e:"atk",u:s.u,tg:t.tg,eat:l,show:a}),l)n.st.eat++,n.st.web.push([s.id,o.id]),o.h=0,Zt(i,{e:"eat",u:s.u,d:o.u,a:s.id,b:o.id}),Un(o,"thorn")&&Ir(i,s,e,1,"thorn"),j[s.id].eat&&s.h>0&&Pn(i,e,j[s.id].eat,{self:s});else{let c=o.a+(Un(o,"thorn")?1:0),f=Un(s,"poison"),u=Un(o,"poison"),h=Ir(i,o,r,s.a,"atk"),d=Ir(i,s,e,c,"back");h&&f&&o.h>0&&(o.h=0,Zt(i,{e:"poison",u:o.u})),d&&u&&s.h>0&&(s.h=0,Zt(i,{e:"poison",u:s.u}))}Lr(i)}}return i.over||Lr(i),i.ev}function Au(i){let t=i.cur,e=i.P[t],n=[],s=new Set;if(e.hand.forEach((r,a)=>{if(s.has(r.id)||!Li(i,t,a))return;s.add(r.id);let o=Yn(i,t,j[r.id].play);if(o&&o.length)for(let l of o)n.push({k:"play",i:a,tg:l});else n.push({k:"play",i:a})}),Bs(i,t)){let r=Yn(i,t,ls(i,t));if(r)for(let a of r)n.push({k:"pow",tg:a});else n.push({k:"pow"})}for(let r of e.board)if(Fn(i,r))for(let a of Os(i,r))n.push({k:"atk",u:r.u,tg:a});return n}function cs(i,t){if(!Nt[i])return"\uAE30\uD6C4\uB97C \uACE8\uB77C \uC8FC\uC138\uC694.";if(!Array.isArray(t)||t.length!==Kt.deck)return`\uCE74\uB4DC\uB294 ${Kt.deck}\uC7A5\uC774\uC5B4\uC57C \uD574\uC694. \uC9C0\uAE08 ${t?t.length:0}\uC7A5\uC774\uC5D0\uC694.`;let e={};for(let n of t){let s=j[n];if(!s||s.c==="token")return"\uC5C6\uB294 \uCE74\uB4DC\uAC00 \uC788\uC5B4\uC694.";if(s.c!==i&&s.c!=="common")return`${s.n}\uC740(\uB294) \uC774 \uAE30\uD6C4\uC758 \uCE74\uB4DC\uAC00 \uC544\uB2C8\uC5D0\uC694.`;if(e[n]=(e[n]||0)+1,e[n]>Kt.copies)return`${s.n} \uCE74\uB4DC\uAC00 ${Kt.copies}\uC7A5\uBCF4\uB2E4 \uB9CE\uC544\uC694.`}return null}var af=0,oh=1,of=2;var ws=1,lf=2,mr=3,gi=0,on=1,ei=2,ni=0,gs=1,lh=2,ch=3,hh=4,cf=5;var zi=100,hf=101,uf=102,ff=103,df=104,pf=200,mf=201,gf=202,xf=203,ho=204,uo=205,_f=206,vf=207,yf=208,bf=209,Mf=210,Sf=211,wf=212,Tf=213,Af=214,fo=0,po=1,mo=2,xs=3,go=4,xo=5,_o=6,vo=7,Ko=0,Ef=1,Cf=2,Vn=0,uh=1,fh=2,dh=3,ph=4,mh=5,gh=6,xh=7;var _h=300,qi=301,Ts=302,jo=303,Qo=304,pa=306,yo=1e3,Kn=1001,bo=1002,Xe=1003,Rf=1004;var ma=1005;var Ze=1006,tl=1007;var Yi=1008;var xn=1009,vh=1010,yh=1011,gr=1012,el=1013,Hn=1014,Gn=1015,ii=1016,nl=1017,il=1018,xr=1020,bh=35902,Mh=35899,Sh=1021,wh=1022,Nn=1023,jn=1026,Zi=1027,Th=1028,sl=1029,Ji=1030,rl=1031;var al=1033,ga=33776,xa=33777,_a=33778,va=33779,ol=35840,ll=35841,cl=35842,hl=35843,ul=36196,fl=37492,dl=37496,pl=37488,ml=37489,ya=37490,gl=37491,xl=37808,_l=37809,vl=37810,yl=37811,bl=37812,Ml=37813,Sl=37814,wl=37815,Tl=37816,Al=37817,El=37818,Cl=37819,Rl=37820,Pl=37821,Il=36492,Ll=36494,Dl=36495,Nl=36283,Ul=36284,ba=36285,Fl=36286;var Hr=2300,Mo=2301,co=2302,Xc=2303,qc=2400,Yc=2401,Zc=2402;var Pf=3200;var kl=0,If=1,bi="",tn="srgb",Gr="srgb-linear",Wr="linear",ae="srgb";var ps=7680;var Jc=519,Lf=512,Df=513,Nf=514,Ol=515,Uf=516,Ff=517,Bl=518,kf=519,Kc=35044;var Ah="300 es",zn=2e3,er=2001;function wp(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Tp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function $r(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Of(){let i=$r("canvas");return i.style.display="block",i}var Cu={},nr=null;function Eh(...i){let t="THREE."+i.shift();nr?nr("log",t,...i):console.log(t,...i)}function Bf(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ut(...i){i=Bf(i);let t="THREE."+i.shift();if(nr)nr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Ot(...i){i=Bf(i);let t="THREE."+i.shift();if(nr)nr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function ms(...i){let t=i.join(" ");t in Cu||(Cu[t]=!0,Ut(...i))}function zf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Vf={[fo]:po,[mo]:_o,[go]:vo,[xs]:xo,[po]:fo,[_o]:mo,[vo]:go,[xo]:xs},Qn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},je=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var vc=Math.PI/180,So=180/Math.PI;function _r(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(je[i&255]+je[i>>8&255]+je[i>>16&255]+je[i>>24&255]+"-"+je[t&255]+je[t>>8&255]+"-"+je[t>>16&15|64]+je[t>>24&255]+"-"+je[e&63|128]+je[e>>8&255]+"-"+je[e>>16&255]+je[e>>24&255]+je[n&255]+je[n>>8&255]+je[n>>16&255]+je[n>>24&255]).toLowerCase()}function jt(i,t,e){return Math.max(t,Math.min(e,i))}function Ap(i,t){return(i%t+t)%t}function yc(i,t,e){return(1-e)*i+e*t}function Nr(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function mn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}var Dh=class Dh{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=jt(this.x,t.x,e.x),this.y=jt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=jt(this.x,t,e),this.y=jt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(jt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Dh.prototype.isVector2=!0;var bt=Dh,ti=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],f=n[s+2],u=n[s+3],h=r[a+0],d=r[a+1],p=r[a+2],_=r[a+3];if(u!==_||l!==h||c!==d||f!==p){let m=l*h+c*d+f*p+u*_;m<0&&(h=-h,d=-d,p=-p,_=-_,m=-m);let g=1-o;if(m<.9995){let w=Math.acos(m),C=Math.sin(w);g=Math.sin(g*w)/C,o=Math.sin(o*w)/C,l=l*g+h*o,c=c*g+d*o,f=f*g+p*o,u=u*g+_*o}else{l=l*g+h*o,c=c*g+d*o,f=f*g+p*o,u=u*g+_*o;let w=1/Math.sqrt(l*l+c*c+f*f+u*u);l*=w,c*=w,f*=w,u*=w}}t[e]=l,t[e+1]=c,t[e+2]=f,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],f=n[s+3],u=r[a],h=r[a+1],d=r[a+2],p=r[a+3];return t[e]=o*p+f*u+l*d-c*h,t[e+1]=l*p+f*h+c*u-o*d,t[e+2]=c*p+f*d+o*h-l*u,t[e+3]=f*p-o*u-l*h-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),f=o(s/2),u=o(r/2),h=l(n/2),d=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=h*f*u+c*d*p,this._y=c*d*u-h*f*p,this._z=c*f*p+h*d*u,this._w=c*f*u-h*d*p;break;case"YXZ":this._x=h*f*u+c*d*p,this._y=c*d*u-h*f*p,this._z=c*f*p-h*d*u,this._w=c*f*u+h*d*p;break;case"ZXY":this._x=h*f*u-c*d*p,this._y=c*d*u+h*f*p,this._z=c*f*p+h*d*u,this._w=c*f*u-h*d*p;break;case"ZYX":this._x=h*f*u-c*d*p,this._y=c*d*u+h*f*p,this._z=c*f*p-h*d*u,this._w=c*f*u+h*d*p;break;case"YZX":this._x=h*f*u+c*d*p,this._y=c*d*u+h*f*p,this._z=c*f*p-h*d*u,this._w=c*f*u-h*d*p;break;case"XZY":this._x=h*f*u-c*d*p,this._y=c*d*u-h*f*p,this._z=c*f*p+h*d*u,this._w=c*f*u+h*d*p;break;default:Ut("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],f=e[6],u=e[10],h=n+o+u;if(h>0){let d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(f-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(n>o&&n>u){let d=2*Math.sqrt(1+n-o-u);this._w=(f-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>u){let d=2*Math.sqrt(1+o-n-u);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+f)/d}else{let d=2*Math.sqrt(1+u-n-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+f)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(jt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,f=e._w;return this._x=n*f+a*o+s*c-r*l,this._y=s*f+a*l+r*o-n*c,this._z=r*f+a*c+n*l-s*o,this._w=a*f-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),f=Math.sin(c);l=Math.sin(l*c)/f,e=Math.sin(e*c)/f,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Nh=class Nh{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ru.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ru.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),f=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+l*c+a*u-o*f,this.y=n+l*f+o*c-r*u,this.z=s+l*u+r*f-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=jt(this.x,t.x,e.x),this.y=jt(this.y,t.y,e.y),this.z=jt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=jt(this.x,t,e),this.y=jt(this.y,t,e),this.z=jt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return bc.copy(this).projectOnVector(t),this.sub(bc)}reflect(t){return this.sub(bc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(jt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Nh.prototype.isVector3=!0;var N=Nh,bc=new N,Ru=new ti,Uh=class Uh{constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let f=this.elements;return f[0]=t,f[1]=s,f[2]=o,f[3]=e,f[4]=r,f[5]=l,f[6]=n,f[7]=a,f[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],f=n[4],u=n[7],h=n[2],d=n[5],p=n[8],_=s[0],m=s[3],g=s[6],w=s[1],C=s[4],b=s[7],R=s[2],T=s[5],M=s[8];return r[0]=a*_+o*w+l*R,r[3]=a*m+o*C+l*T,r[6]=a*g+o*b+l*M,r[1]=c*_+f*w+u*R,r[4]=c*m+f*C+u*T,r[7]=c*g+f*b+u*M,r[2]=h*_+d*w+p*R,r[5]=h*m+d*C+p*T,r[8]=h*g+d*b+p*M,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],f=t[8];return e*a*f-e*o*c-n*r*f+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],f=t[8],u=f*a-o*c,h=o*l-f*r,d=c*r-a*l,p=e*u+n*h+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/p;return t[0]=u*_,t[1]=(s*c-f*n)*_,t[2]=(o*n-s*a)*_,t[3]=h*_,t[4]=(f*e-s*l)*_,t[5]=(s*r-o*e)*_,t[6]=d*_,t[7]=(n*l-c*e)*_,t[8]=(a*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return ms("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Mc.makeScale(t,e)),this}rotate(t){return ms("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Mc.makeRotation(-t)),this}translate(t,e){return ms("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Mc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Uh.prototype.isMatrix3=!0;var Vt=Uh,Mc=new Vt,Pu=new Vt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Iu=new Vt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ep(){let i={enabled:!0,workingColorSpace:Gr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ae&&(s.r=mi(s.r),s.g=mi(s.g),s.b=mi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ae&&(s.r=Qs(s.r),s.g=Qs(s.g),s.b=Qs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===bi?Wr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return ms("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return ms("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Gr]:{primaries:t,whitePoint:n,transfer:Wr,toXYZ:Pu,fromXYZ:Iu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:tn},outputColorSpaceConfig:{drawingBufferColorSpace:tn}},[tn]:{primaries:t,whitePoint:n,transfer:ae,toXYZ:Pu,fromXYZ:Iu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:tn}}}),i}var te=Ep();function mi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Qs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Vs,wo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Vs===void 0&&(Vs=$r("canvas")),Vs.width=t.width,Vs.height=t.height;let s=Vs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Vs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=$r("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=mi(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(mi(e[n]/255)*255):e[n]=mi(e[n]);return{data:e,width:t.width,height:t.height}}else return Ut("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Cp=0,ir=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Cp++}),this.uuid=_r(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Sc(s[a].image)):r.push(Sc(s[a]))}else r=Sc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Sc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?wo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ut("Texture: Unable to serialize Texture."),{})}var Rp=0,wc=new N,an=class i extends Qn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Kn,s=Kn,r=Ze,a=Yi,o=Nn,l=xn,c=i.DEFAULT_ANISOTROPY,f=bi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Rp++}),this.uuid=_r(),this.name="",this.source=new ir(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new bt(0,0),this.repeat=new bt(1,1),this.center=new bt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Vt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(wc).x}get height(){return this.source.getSize(wc).y}get depth(){return this.source.getSize(wc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Ut(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ut(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==_h)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case yo:t.x=t.x-Math.floor(t.x);break;case Kn:t.x=t.x<0?0:1;break;case bo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case yo:t.y=t.y-Math.floor(t.y);break;case Kn:t.y=t.y<0?0:1;break;case bo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};an.DEFAULT_IMAGE=null;an.DEFAULT_MAPPING=_h;an.DEFAULT_ANISOTROPY=1;var Fh=class Fh{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],f=l[4],u=l[8],h=l[1],d=l[5],p=l[9],_=l[2],m=l[6],g=l[10];if(Math.abs(f-h)<.01&&Math.abs(u-_)<.01&&Math.abs(p-m)<.01){if(Math.abs(f+h)<.1&&Math.abs(u+_)<.1&&Math.abs(p+m)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let C=(c+1)/2,b=(d+1)/2,R=(g+1)/2,T=(f+h)/4,M=(u+_)/4,x=(p+m)/4;return C>b&&C>R?C<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(C),s=T/n,r=M/n):b>R?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=T/s,r=x/s):R<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),n=M/r,s=x/r),this.set(n,s,r,e),this}let w=Math.sqrt((m-p)*(m-p)+(u-_)*(u-_)+(h-f)*(h-f));return Math.abs(w)<.001&&(w=1),this.x=(m-p)/w,this.y=(u-_)/w,this.z=(h-f)/w,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=jt(this.x,t.x,e.x),this.y=jt(this.y,t.y,e.y),this.z=jt(this.z,t.z,e.z),this.w=jt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=jt(this.x,t,e),this.y=jt(this.y,t,e),this.z=jt(this.z,t,e),this.w=jt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Fh.prototype.isVector4=!0;var ye=Fh,To=class extends Qn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ze,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ye(0,0,t,e),this.scissorTest=!1,this.viewport=new ye(0,0,t,e),this.textures=[];let s={width:t,height:e,depth:n.depth},r=new an(s),a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Ze,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new ir(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Mn=class extends To{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Xr=class extends an{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Xe,this.minFilter=Xe,this.wrapR=Kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ao=class extends an{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Xe,this.minFilter=Xe,this.wrapR=Kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Jo=class Jo{constructor(t,e,n,s,r,a,o,l,c,f,u,h,d,p,_,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,f,u,h,d,p,_,m)}set(t,e,n,s,r,a,o,l,c,f,u,h,d,p,_,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=f,g[10]=u,g[14]=h,g[3]=d,g[7]=p,g[11]=_,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Jo().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Hs.setFromMatrixColumn(t,0).length(),r=1/Hs.setFromMatrixColumn(t,1).length(),a=1/Hs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),f=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let h=a*f,d=a*u,p=o*f,_=o*u;e[0]=l*f,e[4]=-l*u,e[8]=c,e[1]=d+p*c,e[5]=h-_*c,e[9]=-o*l,e[2]=_-h*c,e[6]=p+d*c,e[10]=a*l}else if(t.order==="YXZ"){let h=l*f,d=l*u,p=c*f,_=c*u;e[0]=h+_*o,e[4]=p*o-d,e[8]=a*c,e[1]=a*u,e[5]=a*f,e[9]=-o,e[2]=d*o-p,e[6]=_+h*o,e[10]=a*l}else if(t.order==="ZXY"){let h=l*f,d=l*u,p=c*f,_=c*u;e[0]=h-_*o,e[4]=-a*u,e[8]=p+d*o,e[1]=d+p*o,e[5]=a*f,e[9]=_-h*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let h=a*f,d=a*u,p=o*f,_=o*u;e[0]=l*f,e[4]=p*c-d,e[8]=h*c+_,e[1]=l*u,e[5]=_*c+h,e[9]=d*c-p,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let h=a*l,d=a*c,p=o*l,_=o*c;e[0]=l*f,e[4]=_-h*u,e[8]=p*u+d,e[1]=u,e[5]=a*f,e[9]=-o*f,e[2]=-c*f,e[6]=d*u+p,e[10]=h-_*u}else if(t.order==="XZY"){let h=a*l,d=a*c,p=o*l,_=o*c;e[0]=l*f,e[4]=-u,e[8]=c*f,e[1]=h*u+_,e[5]=a*f,e[9]=d*u-p,e[2]=p*u-d,e[6]=o*f,e[10]=_*u+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Pp,t,Ip)}lookAt(t,e,n){let s=this.elements;return yn.subVectors(t,e),yn.lengthSq()===0&&(yn.z=1),yn.normalize(),Di.crossVectors(n,yn),Di.lengthSq()===0&&(Math.abs(n.z)===1?yn.x+=1e-4:yn.z+=1e-4,yn.normalize(),Di.crossVectors(n,yn)),Di.normalize(),Ba.crossVectors(yn,Di),s[0]=Di.x,s[4]=Ba.x,s[8]=yn.x,s[1]=Di.y,s[5]=Ba.y,s[9]=yn.y,s[2]=Di.z,s[6]=Ba.z,s[10]=yn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],f=n[1],u=n[5],h=n[9],d=n[13],p=n[2],_=n[6],m=n[10],g=n[14],w=n[3],C=n[7],b=n[11],R=n[15],T=s[0],M=s[4],x=s[8],y=s[12],A=s[1],E=s[5],I=s[9],L=s[13],z=s[2],D=s[6],G=s[10],O=s[14],X=s[3],Q=s[7],at=s[11],xt=s[15];return r[0]=a*T+o*A+l*z+c*X,r[4]=a*M+o*E+l*D+c*Q,r[8]=a*x+o*I+l*G+c*at,r[12]=a*y+o*L+l*O+c*xt,r[1]=f*T+u*A+h*z+d*X,r[5]=f*M+u*E+h*D+d*Q,r[9]=f*x+u*I+h*G+d*at,r[13]=f*y+u*L+h*O+d*xt,r[2]=p*T+_*A+m*z+g*X,r[6]=p*M+_*E+m*D+g*Q,r[10]=p*x+_*I+m*G+g*at,r[14]=p*y+_*L+m*O+g*xt,r[3]=w*T+C*A+b*z+R*X,r[7]=w*M+C*E+b*D+R*Q,r[11]=w*x+C*I+b*G+R*at,r[15]=w*y+C*L+b*O+R*xt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],f=t[2],u=t[6],h=t[10],d=t[14],p=t[3],_=t[7],m=t[11],g=t[15],w=l*d-c*h,C=o*d-c*u,b=o*h-l*u,R=a*d-c*f,T=a*h-l*f,M=a*u-o*f;return e*(_*w-m*C+g*b)-n*(p*w-m*R+g*T)+s*(p*C-_*R+g*M)-r*(p*b-_*T+m*M)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],f=t[10];return e*(a*f-o*c)-n*(r*f-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],f=t[8],u=t[9],h=t[10],d=t[11],p=t[12],_=t[13],m=t[14],g=t[15],w=e*o-n*a,C=e*l-s*a,b=e*c-r*a,R=n*l-s*o,T=n*c-r*o,M=s*c-r*l,x=f*_-u*p,y=f*m-h*p,A=f*g-d*p,E=u*m-h*_,I=u*g-d*_,L=h*g-d*m,z=w*L-C*I+b*E+R*A-T*y+M*x;if(z===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let D=1/z;return t[0]=(o*L-l*I+c*E)*D,t[1]=(s*I-n*L-r*E)*D,t[2]=(_*M-m*T+g*R)*D,t[3]=(h*T-u*M-d*R)*D,t[4]=(l*A-a*L-c*y)*D,t[5]=(e*L-s*A+r*y)*D,t[6]=(m*b-p*M-g*C)*D,t[7]=(f*M-h*b+d*C)*D,t[8]=(a*I-o*A+c*x)*D,t[9]=(n*A-e*I-r*x)*D,t[10]=(p*T-_*b+g*w)*D,t[11]=(u*b-f*T-d*w)*D,t[12]=(o*y-a*E-l*x)*D,t[13]=(e*E-n*y+s*x)*D,t[14]=(_*C-p*R-m*w)*D,t[15]=(f*R-u*C+h*w)*D,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,f=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,f*o+n,f*l-s*a,0,c*l-s*o,f*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,f=a+a,u=o+o,h=r*c,d=r*f,p=r*u,_=a*f,m=a*u,g=o*u,w=l*c,C=l*f,b=l*u,R=n.x,T=n.y,M=n.z;return s[0]=(1-(_+g))*R,s[1]=(d+b)*R,s[2]=(p-C)*R,s[3]=0,s[4]=(d-b)*T,s[5]=(1-(h+g))*T,s[6]=(m+w)*T,s[7]=0,s[8]=(p+C)*M,s[9]=(m-w)*M,s[10]=(1-(h+_))*M,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Hs.set(s[0],s[1],s[2]).length(),o=Hs.set(s[4],s[5],s[6]).length(),l=Hs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),kn.copy(this);let c=1/a,f=1/o,u=1/l;return kn.elements[0]*=c,kn.elements[1]*=c,kn.elements[2]*=c,kn.elements[4]*=f,kn.elements[5]*=f,kn.elements[6]*=f,kn.elements[8]*=u,kn.elements[9]*=u,kn.elements[10]*=u,e.setFromRotationMatrix(kn),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=zn,l=!1){let c=this.elements,f=2*r/(e-t),u=2*r/(n-s),h=(e+t)/(e-t),d=(n+s)/(n-s),p,_;if(l)p=r/(a-r),_=a*r/(a-r);else if(o===zn)p=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===er)p=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=f,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=zn,l=!1){let c=this.elements,f=2/(e-t),u=2/(n-s),h=-(e+t)/(e-t),d=-(n+s)/(n-s),p,_;if(l)p=1/(a-r),_=a/(a-r);else if(o===zn)p=-2/(a-r),_=-(a+r)/(a-r);else if(o===er)p=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=f,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Jo.prototype.isMatrix4=!0;var ge=Jo,Hs=new N,kn=new ge,Pp=new N(0,0,0),Ip=new N(1,1,1),Di=new N,Ba=new N,yn=new N,Lu=new ge,Du=new ti,xi=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],f=s[9],u=s[2],h=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(jt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-f,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-jt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(jt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-jt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(h,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(jt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-jt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-f,d),this._y=0);break;default:Ut("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Lu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Lu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Du.setFromEuler(this),this.setFromQuaternion(Du,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};xi.DEFAULT_ORDER="XYZ";var sr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Lp=0,Nu=new N,Gs=new ti,hi=new ge,za=new N,Ur=new N,Dp=new N,Np=new ti,Uu=new N(1,0,0),Fu=new N(0,1,0),ku=new N(0,0,1),Ou={type:"added"},Up={type:"removed"},Ws={type:"childadded",child:null},Tc={type:"childremoved",child:null},Je=class i extends Qn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Lp++}),this.uuid=_r(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new N,e=new xi,n=new ti,s=new N(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ge},normalMatrix:{value:new Vt}}),this.matrix=new ge,this.matrixWorld=new ge,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new sr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Gs.setFromAxisAngle(t,e),this.quaternion.multiply(Gs),this}rotateOnWorldAxis(t,e){return Gs.setFromAxisAngle(t,e),this.quaternion.premultiply(Gs),this}rotateX(t){return this.rotateOnAxis(Uu,t)}rotateY(t){return this.rotateOnAxis(Fu,t)}rotateZ(t){return this.rotateOnAxis(ku,t)}translateOnAxis(t,e){return Nu.copy(t).applyQuaternion(this.quaternion),this.position.add(Nu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Uu,t)}translateY(t){return this.translateOnAxis(Fu,t)}translateZ(t){return this.translateOnAxis(ku,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(hi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?za.copy(t):za.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ur.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?hi.lookAt(Ur,za,this.up):hi.lookAt(za,Ur,this.up),this.quaternion.setFromRotationMatrix(hi),s&&(hi.extractRotation(s.matrixWorld),Gs.setFromRotationMatrix(hi),this.quaternion.premultiply(Gs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Ot("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ou),Ws.child=t,this.dispatchEvent(Ws),Ws.child=null):Ot("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Up),Tc.child=t,this.dispatchEvent(Tc),Tc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),hi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),hi.multiply(t.parent.matrixWorld)),t.applyMatrix4(hi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ou),Ws.child=t,this.dispatchEvent(Ws),Ws.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ur,t,Dp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ur,Np,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),this.static!==!1&&(s.static=this.static),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,f=l.length;c<f;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),f=a(t.images),u=a(t.shapes),h=a(t.skeletons),d=a(t.animations),p=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),f.length>0&&(n.images=f),u.length>0&&(n.shapes=u),h.length>0&&(n.skeletons=h),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){let l=[];for(let c in o){let f=o[c];delete f.metadata,l.push(f)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Je.DEFAULT_UP=new N(0,1,0);Je.DEFAULT_MATRIX_AUTO_UPDATE=!0;Je.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var gn=class extends Je{constructor(){super(),this.isGroup=!0,this.type="Group"}},Fp={type:"move"},rr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new gn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new gn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new gn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let _ of t.hand.values()){let m=e.getJointPose(_,n),g=this._getHandJoint(c,_);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let f=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],h=f.position.distanceTo(u.position),d=.02,p=.005;c.inputState.pinching&&h>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&h<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Fp)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new gn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Hf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ni={h:0,s:0,l:0},Va={h:0,s:0,l:0};function Ac(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Ht=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=tn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,te.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=te.workingColorSpace){return this.r=t,this.g=e,this.b=n,te.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=te.workingColorSpace){if(t=Ap(t,1),e=jt(e,0,1),n=jt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Ac(a,r,t+1/3),this.g=Ac(a,r,t),this.b=Ac(a,r,t-1/3)}return te.colorSpaceToWorking(this,s),this}setStyle(t,e=tn){function n(r){r!==void 0&&parseFloat(r)<1&&Ut("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Ut("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Ut("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=tn){let n=Hf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Ut("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=mi(t.r),this.g=mi(t.g),this.b=mi(t.b),this}copyLinearToSRGB(t){return this.r=Qs(t.r),this.g=Qs(t.g),this.b=Qs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=tn){return te.workingToColorSpace(Qe.copy(this),t),Math.round(jt(Qe.r*255,0,255))*65536+Math.round(jt(Qe.g*255,0,255))*256+Math.round(jt(Qe.b*255,0,255))}getHexString(t=tn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=te.workingColorSpace){te.workingToColorSpace(Qe.copy(this),e);let n=Qe.r,s=Qe.g,r=Qe.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,f=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=f<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=f,t}getRGB(t,e=te.workingColorSpace){return te.workingToColorSpace(Qe.copy(this),e),t.r=Qe.r,t.g=Qe.g,t.b=Qe.b,t}getStyle(t=tn){te.workingToColorSpace(Qe.copy(this),t);let e=Qe.r,n=Qe.g,s=Qe.b;return t!==tn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Ni),this.setHSL(Ni.h+t,Ni.s+e,Ni.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ni),t.getHSL(Va);let n=yc(Ni.h,Va.h,e),s=yc(Ni.s,Va.s,e),r=yc(Ni.l,Va.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Qe=new Ht;Ht.NAMES=Hf;var _s=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ht(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},vs=class extends Je{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new xi,this.environmentIntensity=1,this.environmentRotation=new xi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},On=new N,ui=new N,Ec=new N,fi=new N,$s=new N,Xs=new N,Bu=new N,Cc=new N,Rc=new N,Pc=new N,Ic=new ye,Lc=new ye,Dc=new ye,Bi=class i{constructor(t=new N,e=new N,n=new N){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),On.subVectors(t,e),s.cross(On);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){On.subVectors(s,e),ui.subVectors(n,e),Ec.subVectors(t,e);let a=On.dot(On),o=On.dot(ui),l=On.dot(Ec),c=ui.dot(ui),f=ui.dot(Ec),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let h=1/u,d=(c*l-o*f)*h,p=(a*f-o*l)*h;return r.set(1-d-p,p,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,fi)===null?!1:fi.x>=0&&fi.y>=0&&fi.x+fi.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,fi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,fi.x),l.addScaledVector(a,fi.y),l.addScaledVector(o,fi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Ic.setScalar(0),Lc.setScalar(0),Dc.setScalar(0),Ic.fromBufferAttribute(t,e),Lc.fromBufferAttribute(t,n),Dc.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Ic,r.x),a.addScaledVector(Lc,r.y),a.addScaledVector(Dc,r.z),a}static isFrontFacing(t,e,n,s){return On.subVectors(n,e),ui.subVectors(t,e),On.cross(ui).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return On.subVectors(this.c,this.b),ui.subVectors(this.a,this.b),On.cross(ui).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;$s.subVectors(s,n),Xs.subVectors(r,n),Cc.subVectors(t,n);let l=$s.dot(Cc),c=Xs.dot(Cc);if(l<=0&&c<=0)return e.copy(n);Rc.subVectors(t,s);let f=$s.dot(Rc),u=Xs.dot(Rc);if(f>=0&&u<=f)return e.copy(s);let h=l*u-f*c;if(h<=0&&l>=0&&f<=0)return a=l/(l-f),e.copy(n).addScaledVector($s,a);Pc.subVectors(t,r);let d=$s.dot(Pc),p=Xs.dot(Pc);if(p>=0&&d<=p)return e.copy(r);let _=d*c-l*p;if(_<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(n).addScaledVector(Xs,o);let m=f*p-d*u;if(m<=0&&u-f>=0&&d-p>=0)return Bu.subVectors(r,s),o=(u-f)/(u-f+(d-p)),e.copy(s).addScaledVector(Bu,o);let g=1/(m+_+h);return a=_*g,o=h*g,e.copy(n).addScaledVector($s,a).addScaledVector(Xs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Vi=class{constructor(t=new N(1/0,1/0,1/0),e=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Bn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Bn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Bn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Bn):Bn.fromBufferAttribute(r,a),Bn.applyMatrix4(t.matrixWorld),this.expandByPoint(Bn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ha.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ha.copy(n.boundingBox)),Ha.applyMatrix4(t.matrixWorld),this.union(Ha)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Bn),Bn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Fr),Ga.subVectors(this.max,Fr),qs.subVectors(t.a,Fr),Ys.subVectors(t.b,Fr),Zs.subVectors(t.c,Fr),Ui.subVectors(Ys,qs),Fi.subVectors(Zs,Ys),hs.subVectors(qs,Zs);let e=[0,-Ui.z,Ui.y,0,-Fi.z,Fi.y,0,-hs.z,hs.y,Ui.z,0,-Ui.x,Fi.z,0,-Fi.x,hs.z,0,-hs.x,-Ui.y,Ui.x,0,-Fi.y,Fi.x,0,-hs.y,hs.x,0];return!Nc(e,qs,Ys,Zs,Ga)||(e=[1,0,0,0,1,0,0,0,1],!Nc(e,qs,Ys,Zs,Ga))?!1:(Wa.crossVectors(Ui,Fi),e=[Wa.x,Wa.y,Wa.z],Nc(e,qs,Ys,Zs,Ga))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Bn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Bn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(di[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),di[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),di[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),di[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),di[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),di[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),di[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),di[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(di),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},di=[new N,new N,new N,new N,new N,new N,new N,new N],Bn=new N,Ha=new Vi,qs=new N,Ys=new N,Zs=new N,Ui=new N,Fi=new N,hs=new N,Fr=new N,Ga=new N,Wa=new N,us=new N;function Nc(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){us.fromArray(i,r);let o=s.x*Math.abs(us.x)+s.y*Math.abs(us.y)+s.z*Math.abs(us.z),l=t.dot(us),c=e.dot(us),f=n.dot(us);if(Math.max(-Math.max(l,c,f),Math.min(l,c,f))>o)return!1}return!0}var Ue=new N,$a=new bt,kp=0,Oe=class extends Qn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:kp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Kc,this.updateRanges=[],this.gpuType=Gn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)$a.fromBufferAttribute(this,e),$a.applyMatrix3(t),this.setXY(e,$a.x,$a.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ue.fromBufferAttribute(this,e),Ue.applyMatrix3(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ue.fromBufferAttribute(this,e),Ue.applyMatrix4(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ue.fromBufferAttribute(this,e),Ue.applyNormalMatrix(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ue.fromBufferAttribute(this,e),Ue.transformDirection(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Nr(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=mn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Nr(e,this.array)),e}setX(t,e){return this.normalized&&(e=mn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Nr(e,this.array)),e}setY(t,e){return this.normalized&&(e=mn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Nr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=mn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Nr(e,this.array)),e}setW(t,e){return this.normalized&&(e=mn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=mn(e,this.array),n=mn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=mn(e,this.array),n=mn(n,this.array),s=mn(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=mn(e,this.array),n=mn(n,this.array),s=mn(s,this.array),r=mn(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Kc&&(t.usage=this.usage),t}dispose(){this.dispatchEvent({type:"dispose"})}};var qr=class extends Oe{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Yr=class extends Oe{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var fe=class extends Oe{constructor(t,e,n){super(new Float32Array(t),e,n)}},Op=new Vi,kr=new N,Uc=new N,ys=class{constructor(t=new N,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Op.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;kr.subVectors(t,this.center);let e=kr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(kr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Uc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(kr.copy(t.center).add(Uc)),this.expandByPoint(kr.copy(t.center).sub(Uc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Bp=0,Ln=new ge,Fc=new Je,Js=new N,bn=new Vi,Or=new Vi,We=new N,Be=class i extends Qn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Bp++}),this.uuid=_r(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(wp(t)?Yr:qr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Vt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Ln.makeRotationFromQuaternion(t),this.applyMatrix4(Ln),this}rotateX(t){return Ln.makeRotationX(t),this.applyMatrix4(Ln),this}rotateY(t){return Ln.makeRotationY(t),this.applyMatrix4(Ln),this}rotateZ(t){return Ln.makeRotationZ(t),this.applyMatrix4(Ln),this}translate(t,e,n){return Ln.makeTranslation(t,e,n),this.applyMatrix4(Ln),this}scale(t,e,n){return Ln.makeScale(t,e,n),this.applyMatrix4(Ln),this}lookAt(t){return Fc.lookAt(t),Fc.updateMatrix(),this.applyMatrix4(Fc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Js).negate(),this.translate(Js.x,Js.y,Js.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new fe(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Ut("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Vi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ot("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];bn.setFromBufferAttribute(r),this.morphTargetsRelative?(We.addVectors(this.boundingBox.min,bn.min),this.boundingBox.expandByPoint(We),We.addVectors(this.boundingBox.max,bn.max),this.boundingBox.expandByPoint(We)):(this.boundingBox.expandByPoint(bn.min),this.boundingBox.expandByPoint(bn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ot('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ys);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ot("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(t){let n=this.boundingSphere.center;if(bn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Or.setFromBufferAttribute(o),this.morphTargetsRelative?(We.addVectors(bn.min,Or.min),bn.expandByPoint(We),We.addVectors(bn.max,Or.max),bn.expandByPoint(We)):(bn.expandByPoint(Or.min),bn.expandByPoint(Or.max))}bn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)We.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(We));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,f=o.count;c<f;c++)We.fromBufferAttribute(o,c),l&&(Js.fromBufferAttribute(t,c),We.add(Js)),s=Math.max(s,n.distanceToSquared(We))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ot('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Ot("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Oe(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[];for(let x=0;x<n.count;x++)o[x]=new N,l[x]=new N;let c=new N,f=new N,u=new N,h=new bt,d=new bt,p=new bt,_=new N,m=new N;function g(x,y,A){c.fromBufferAttribute(n,x),f.fromBufferAttribute(n,y),u.fromBufferAttribute(n,A),h.fromBufferAttribute(r,x),d.fromBufferAttribute(r,y),p.fromBufferAttribute(r,A),f.sub(c),u.sub(c),d.sub(h),p.sub(h);let E=1/(d.x*p.y-p.x*d.y);isFinite(E)&&(_.copy(f).multiplyScalar(p.y).addScaledVector(u,-d.y).multiplyScalar(E),m.copy(u).multiplyScalar(d.x).addScaledVector(f,-p.x).multiplyScalar(E),o[x].add(_),o[y].add(_),o[A].add(_),l[x].add(m),l[y].add(m),l[A].add(m))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let x=0,y=w.length;x<y;++x){let A=w[x],E=A.start,I=A.count;for(let L=E,z=E+I;L<z;L+=3)g(t.getX(L+0),t.getX(L+1),t.getX(L+2))}let C=new N,b=new N,R=new N,T=new N;function M(x){R.fromBufferAttribute(s,x),T.copy(R);let y=o[x];C.copy(y),C.sub(R.multiplyScalar(R.dot(y))).normalize(),b.crossVectors(T,y);let E=b.dot(l[x])<0?-1:1;a.setXYZW(x,C.x,C.y,C.z,E)}for(let x=0,y=w.length;x<y;++x){let A=w[x],E=A.start,I=A.count;for(let L=E,z=E+I;L<z;L+=3)M(t.getX(L+0)),M(t.getX(L+1)),M(t.getX(L+2))}this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Oe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let h=0,d=n.count;h<d;h++)n.setXYZ(h,0,0,0);let s=new N,r=new N,a=new N,o=new N,l=new N,c=new N,f=new N,u=new N;if(t)for(let h=0,d=t.count;h<d;h+=3){let p=t.getX(h+0),_=t.getX(h+1),m=t.getX(h+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,m),f.subVectors(a,r),u.subVectors(s,r),f.cross(u),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),o.add(f),l.add(f),c.add(f),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let h=0,d=e.count;h<d;h+=3)s.fromBufferAttribute(e,h+0),r.fromBufferAttribute(e,h+1),a.fromBufferAttribute(e,h+2),f.subVectors(a,r),u.subVectors(s,r),f.cross(u),n.setXYZ(h+0,f.x,f.y,f.z),n.setXYZ(h+1,f.x,f.y,f.z),n.setXYZ(h+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)We.fromBufferAttribute(t,e),We.normalize(),t.setXYZ(e,We.x,We.y,We.z)}toNonIndexed(){function t(o,l){let c=o.array,f=o.itemSize,u=o.normalized,h=new c.constructor(l.length*f),d=0,p=0;for(let _=0,m=l.length;_<m;_++){o.isInterleavedBufferAttribute?d=l[_]*o.data.stride+o.offset:d=l[_]*f;for(let g=0;g<f;g++)h[p++]=c[d++]}return new Oe(h,f,u)}if(this.index===null)return Ut("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let f=0,u=c.length;f<u;f++){let h=c[f],d=t(h,n);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],f=[];for(let u=0,h=c.length;u<h;u++){let d=c[u];f.push(d.toJSON(t.data))}f.length>0&&(s[l]=f,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let f=s[c];this.setAttribute(c,f.clone(e))}let r=t.morphAttributes;for(let c in r){let f=[],u=r[c];for(let h=0,d=u.length;h<d;h++)f.push(u[h].clone(e));this.morphAttributes[c]=f}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,f=a.length;c<f;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var zp=0,_i=class extends Qn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:zp++}),this.uuid=_r(),this.name="",this.type="Material",this.blending=gs,this.side=gi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ho,this.blendDst=uo,this.blendEquation=zi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ht(0,0,0),this.blendAlpha=0,this.depthFunc=xs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Jc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ps,this.stencilZFail=ps,this.stencilZPass=ps,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Ut(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ut(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==gs&&(n.blending=this.blending),this.side!==gi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ho&&(n.blendSrc=this.blendSrc),this.blendDst!==uo&&(n.blendDst=this.blendDst),this.blendEquation!==zi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==xs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Jc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ps&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ps&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ps&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.allowOverride===!1&&(n.allowOverride=!1),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Ht().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=t.iridescenceThicknessRange),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new bt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new bt().fromArray(t.clearcoatNormalScale)),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var pi=new N,kc=new N,Xa=new N,ki=new N,Oc=new N,qa=new N,Bc=new N,ar=class{constructor(t=new N,e=new N(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,pi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=pi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(pi.copy(this.origin).addScaledVector(this.direction,e),pi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){kc.copy(t).add(e).multiplyScalar(.5),Xa.copy(e).sub(t).normalize(),ki.copy(this.origin).sub(kc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Xa),o=ki.dot(this.direction),l=-ki.dot(Xa),c=ki.lengthSq(),f=Math.abs(1-a*a),u,h,d,p;if(f>0)if(u=a*l-o,h=a*o-l,p=r*f,u>=0)if(h>=-p)if(h<=p){let _=1/f;u*=_,h*=_,d=u*(u+a*h+2*o)+h*(a*u+h+2*l)+c}else h=r,u=Math.max(0,-(a*h+o)),d=-u*u+h*(h+2*l)+c;else h=-r,u=Math.max(0,-(a*h+o)),d=-u*u+h*(h+2*l)+c;else h<=-p?(u=Math.max(0,-(-a*r+o)),h=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+h*(h+2*l)+c):h<=p?(u=0,h=Math.min(Math.max(-r,-l),r),d=h*(h+2*l)+c):(u=Math.max(0,-(a*r+o)),h=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+h*(h+2*l)+c);else h=a>0?-r:r,u=Math.max(0,-(a*h+o)),d=-u*u+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(kc).addScaledVector(Xa,h),d}intersectSphere(t,e){pi.subVectors(t.center,this.origin);let n=pi.dot(this.direction),s=pi.dot(pi)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,f=1/this.direction.y,u=1/this.direction.z,h=this.origin;return c>=0?(n=(t.min.x-h.x)*c,s=(t.max.x-h.x)*c):(n=(t.max.x-h.x)*c,s=(t.min.x-h.x)*c),f>=0?(r=(t.min.y-h.y)*f,a=(t.max.y-h.y)*f):(r=(t.max.y-h.y)*f,a=(t.min.y-h.y)*f),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-h.z)*u,l=(t.max.z-h.z)*u):(o=(t.max.z-h.z)*u,l=(t.min.z-h.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,pi)!==null}intersectTriangle(t,e,n,s,r){Oc.subVectors(e,t),qa.subVectors(n,t),Bc.crossVectors(Oc,qa);let a=this.direction.dot(Bc),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;ki.subVectors(this.origin,t);let l=o*this.direction.dot(qa.crossVectors(ki,qa));if(l<0)return null;let c=o*this.direction.dot(Oc.cross(ki));if(c<0||l+c>a)return null;let f=-o*ki.dot(Bc);return f<0?null:this.at(f/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},vi=class extends _i{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ht(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xi,this.combine=Ko,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},zu=new ge,fs=new ar,Ya=new ys,Vu=new N,Za=new N,Ja=new N,Ka=new N,zc=new N,ja=new N,Hu=new N,Qa=new N,xe=class extends Je{constructor(t=new Be,e=new vi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){ja.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let f=o[l],u=r[l];f!==0&&(zc.fromBufferAttribute(u,t),a?ja.addScaledVector(zc,f):ja.addScaledVector(zc.sub(e),f))}e.add(ja)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ya.copy(n.boundingSphere),Ya.applyMatrix4(r),fs.copy(t.ray).recast(t.near),!(Ya.containsPoint(fs.origin)===!1&&(fs.intersectSphere(Ya,Vu)===null||fs.origin.distanceToSquared(Vu)>(t.far-t.near)**2))&&(zu.copy(r).invert(),fs.copy(t.ray).applyMatrix4(zu),!(n.boundingBox!==null&&fs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,fs)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,f=r.attributes.uv1,u=r.attributes.normal,h=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,_=h.length;p<_;p++){let m=h[p],g=a[m.materialIndex],w=Math.max(m.start,d.start),C=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let b=w,R=C;b<R;b+=3){let T=o.getX(b),M=o.getX(b+1),x=o.getX(b+2);s=to(this,g,t,n,c,f,u,T,M,x),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),_=Math.min(o.count,d.start+d.count);for(let m=p,g=_;m<g;m+=3){let w=o.getX(m),C=o.getX(m+1),b=o.getX(m+2);s=to(this,a,t,n,c,f,u,w,C,b),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,_=h.length;p<_;p++){let m=h[p],g=a[m.materialIndex],w=Math.max(m.start,d.start),C=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let b=w,R=C;b<R;b+=3){let T=b,M=b+1,x=b+2;s=to(this,g,t,n,c,f,u,T,M,x),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),_=Math.min(l.count,d.start+d.count);for(let m=p,g=_;m<g;m+=3){let w=m,C=m+1,b=m+2;s=to(this,a,t,n,c,f,u,w,C,b),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Vp(i,t,e,n,s,r,a,o){let l;if(t.side===on?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===gi,o),l===null)return null;Qa.copy(o),Qa.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Qa);return c<e.near||c>e.far?null:{distance:c,point:Qa.clone(),object:i}}function to(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,Za),i.getVertexPosition(l,Ja),i.getVertexPosition(c,Ka);let f=Vp(i,t,e,n,Za,Ja,Ka,Hu);if(f){let u=new N;Bi.getBarycoord(Hu,Za,Ja,Ka,u),s&&(f.uv=Bi.getInterpolatedAttribute(s,o,l,c,u,new bt)),r&&(f.uv1=Bi.getInterpolatedAttribute(r,o,l,c,u,new bt)),a&&(f.normal=Bi.getInterpolatedAttribute(a,o,l,c,u,new N),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));let h={a:o,b:l,c,normal:new N,materialIndex:0};Bi.getNormal(Za,Ja,Ka,h.normal),f.face=h,f.barycoord=u}return f}var Eo=class extends an{constructor(t=null,e=1,n=1,s,r,a,o,l,c=Xe,f=Xe,u,h){super(null,a,o,l,c,f,s,r,u,h),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Vc=new N,Hp=new N,Gp=new Vt,Jn=class{constructor(t=new N(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Vc.subVectors(n,e).cross(Hp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Vc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Gp.getNormalMatrix(t),s=this.coplanarPoint(Vc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},ds=new ys,Wp=new bt(.5,.5),eo=new N,or=class{constructor(t=new Jn,e=new Jn,n=new Jn,s=new Jn,r=new Jn,a=new Jn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=zn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],f=r[4],u=r[5],h=r[6],d=r[7],p=r[8],_=r[9],m=r[10],g=r[11],w=r[12],C=r[13],b=r[14],R=r[15];if(s[0].setComponents(c-a,d-f,g-p,R-w).normalize(),s[1].setComponents(c+a,d+f,g+p,R+w).normalize(),s[2].setComponents(c+o,d+u,g+_,R+C).normalize(),s[3].setComponents(c-o,d-u,g-_,R-C).normalize(),n)s[4].setComponents(l,h,m,b).normalize(),s[5].setComponents(c-l,d-h,g-m,R-b).normalize();else if(s[4].setComponents(c-l,d-h,g-m,R-b).normalize(),e===zn)s[5].setComponents(c+l,d+h,g+m,R+b).normalize();else if(e===er)s[5].setComponents(l,h,m,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ds.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ds.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ds)}intersectsSprite(t){ds.center.set(0,0,0);let e=Wp.distanceTo(t.center);return ds.radius=.7071067811865476+e,ds.applyMatrix4(t.matrixWorld),this.intersectsSphere(ds)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(eo.x=s.normal.x>0?t.max.x:t.min.x,eo.y=s.normal.y>0?t.max.y:t.min.y,eo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(eo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var lr=class extends _i{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ht(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Gu=new ge,jc=new ar,no=new ys,io=new N,Zr=class extends Je{constructor(t=new Be,e=new lr){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),no.copy(n.boundingSphere),no.applyMatrix4(s),no.radius+=r,t.ray.intersectsSphere(no)===!1)return;Gu.copy(s).invert(),jc.copy(t.ray).applyMatrix4(Gu);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){let h=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let p=h,_=d;p<_;p++){let m=c.getX(p);io.fromBufferAttribute(u,m),Wu(io,m,l,s,t,e,this)}}else{let h=Math.max(0,a.start),d=Math.min(u.count,a.start+a.count);for(let p=h,_=d;p<_;p++)io.fromBufferAttribute(u,p),Wu(io,p,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Wu(i,t,e,n,s,r,a){let o=jc.distanceSqToPoint(i);if(o<e){let l=new N;jc.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Jr=class extends an{constructor(t=[],e=qi,n,s,r,a,o,l,c,f){super(t,e,n,s,r,a,o,l,c,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},cr=class extends an{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var yi=class extends an{constructor(t,e,n=Hn,s,r,a,o=Xe,l=Xe,c,f=jn,u=1){if(f!==jn&&f!==Zi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:t,height:e,depth:u};super(h,s,r,a,o,l,f,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ir(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Co=class extends yi{constructor(t,e=Hn,n=qi,s,r,a=Xe,o=Xe,l,c=jn){let f={width:t,height:t,depth:1},u=[f,f,f,f,f,f];super(t,t,e,n,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Kr=class extends an{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},hr=class i extends Be{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],f=[],u=[],h=0,d=0;p("z","y","x",-1,-1,n,e,t,a,r,0),p("z","y","x",1,-1,n,e,-t,a,r,1),p("x","z","y",1,1,t,n,e,s,a,2),p("x","z","y",1,-1,t,n,-e,s,a,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new fe(c,3)),this.setAttribute("normal",new fe(f,3)),this.setAttribute("uv",new fe(u,2));function p(_,m,g,w,C,b,R,T,M,x,y){let A=b/M,E=R/x,I=b/2,L=R/2,z=T/2,D=M+1,G=x+1,O=0,X=0,Q=new N;for(let at=0;at<G;at++){let xt=at*E-L;for(let Mt=0;Mt<D;Mt++){let Xt=Mt*A-I;Q[_]=Xt*w,Q[m]=xt*C,Q[g]=z,c.push(Q.x,Q.y,Q.z),Q[_]=0,Q[m]=0,Q[g]=T>0?1:-1,f.push(Q.x,Q.y,Q.z),u.push(Mt/M),u.push(1-at/x),O+=1}}for(let at=0;at<x;at++)for(let xt=0;xt<M;xt++){let Mt=h+xt+D*at,Xt=h+xt+D*(at+1),_e=h+(xt+1)+D*(at+1),se=h+(xt+1)+D*at;l.push(Mt,Xt,se),l.push(Xt,_e,se),X+=6}o.addGroup(d,X,y),d+=X,h+=O}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var jr=class i extends Be{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new N,f=new bt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,h=3;u<=e;u++,h+=3){let d=n+u/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),f.x=(a[h]/t+1)/2,f.y=(a[h+1]/t+1)/2,l.push(f.x,f.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new fe(a,3)),this.setAttribute("normal",new fe(o,3)),this.setAttribute("uv",new fe(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Hi=class i extends Be{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let f=[],u=[],h=[],d=[],p=0,_=[],m=n/2,g=0;w(),a===!1&&(t>0&&C(!0),e>0&&C(!1)),this.setIndex(f),this.setAttribute("position",new fe(u,3)),this.setAttribute("normal",new fe(h,3)),this.setAttribute("uv",new fe(d,2));function w(){let b=new N,R=new N,T=0,M=(e-t)/n;for(let x=0;x<=r;x++){let y=[],A=x/r,E=A*(e-t)+t;for(let I=0;I<=s;I++){let L=I/s,z=L*l+o,D=Math.sin(z),G=Math.cos(z);R.x=E*D,R.y=-A*n+m,R.z=E*G,u.push(R.x,R.y,R.z),b.set(D,M,G).normalize(),h.push(b.x,b.y,b.z),d.push(L,1-A),y.push(p++)}_.push(y)}for(let x=0;x<s;x++)for(let y=0;y<r;y++){let A=_[y][x],E=_[y+1][x],I=_[y+1][x+1],L=_[y][x+1];(t>0||y!==0)&&(f.push(A,E,L),T+=3),(e>0||y!==r-1)&&(f.push(E,I,L),T+=3)}c.addGroup(g,T,0),g+=T}function C(b){let R=p,T=new bt,M=new N,x=0,y=b===!0?t:e,A=b===!0?1:-1;for(let I=1;I<=s;I++)u.push(0,m*A,0),h.push(0,A,0),d.push(.5,.5),p++;let E=p;for(let I=0;I<=s;I++){let z=I/s*l+o,D=Math.cos(z),G=Math.sin(z);M.x=y*G,M.y=m*A,M.z=y*D,u.push(M.x,M.y,M.z),h.push(0,A,0),T.x=D*.5+.5,T.y=G*.5*A+.5,d.push(T.x,T.y),p++}for(let I=0;I<s;I++){let L=R+I,z=E+I;b===!0?f.push(z,z+1,L):f.push(z+1,z,L),x+=3}c.addGroup(g,x,b===!0?1:2),g+=x}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Sn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ut("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let f=n[s],h=n[s+1]-f,d=(a-f)/h;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new bt:new N);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new N,s=[],r=[],a=[],o=new N,l=new ge;for(let d=0;d<=t;d++){let p=d/t;s[d]=this.getTangentAt(p,new N)}r[0]=new N,a[0]=new N;let c=Number.MAX_VALUE,f=Math.abs(s[0].x),u=Math.abs(s[0].y),h=Math.abs(s[0].z);f<=c&&(c=f,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),h<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(jt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,p))}a[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(jt(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],d*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},ur=class extends Sn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new bt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let f=Math.cos(this.aRotation),u=Math.sin(this.aRotation),h=l-this.aX,d=c-this.aY;l=h*f-d*u+this.aX,c=h*u+d*f+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Ro=class extends ur{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Ch(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,f,u){let h=(a-r)/c-(o-r)/(c+f)+(o-a)/f,d=(o-a)/f-(l-a)/(f+u)+(l-o)/u;h*=f,d*=f,s(a,o,h,d)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var $u=new N,Xu=new N,Hc=new Ch,Gc=new Ch,Wc=new Ch,Po=class extends Sn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new N){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,f;this.closed||o>0?c=s[(o-1)%r]:(Xu.subVectors(s[0],s[1]).add(s[0]),c=Xu);let u=s[o%r],h=s[(o+1)%r];if(this.closed||o+2<r?f=s[(o+2)%r]:($u.subVectors(s[r-1],s[r-2]).add(s[r-1]),f=$u),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(u),d),_=Math.pow(u.distanceToSquared(h),d),m=Math.pow(h.distanceToSquared(f),d);_<1e-4&&(_=1),p<1e-4&&(p=_),m<1e-4&&(m=_),Hc.initNonuniformCatmullRom(c.x,u.x,h.x,f.x,p,_,m),Gc.initNonuniformCatmullRom(c.y,u.y,h.y,f.y,p,_,m),Wc.initNonuniformCatmullRom(c.z,u.z,h.z,f.z,p,_,m)}else this.curveType==="catmullrom"&&(Hc.initCatmullRom(c.x,u.x,h.x,f.x,this.tension),Gc.initCatmullRom(c.y,u.y,h.y,f.y,this.tension),Wc.initCatmullRom(c.z,u.z,h.z,f.z,this.tension));return n.set(Hc.calc(l),Gc.calc(l),Wc.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new N().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function qu(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function $p(i,t){let e=1-i;return e*e*t}function Xp(i,t){return 2*(1-i)*i*t}function qp(i,t){return i*i*t}function zr(i,t,e,n){return $p(i,t)+Xp(i,e)+qp(i,n)}function Yp(i,t){let e=1-i;return e*e*e*t}function Zp(i,t){let e=1-i;return 3*e*e*i*t}function Jp(i,t){return 3*(1-i)*i*i*t}function Kp(i,t){return i*i*i*t}function Vr(i,t,e,n,s){return Yp(i,t)+Zp(i,e)+Jp(i,n)+Kp(i,s)}var Qr=class extends Sn{constructor(t=new bt,e=new bt,n=new bt,s=new bt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new bt){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Vr(t,s.x,r.x,a.x,o.x),Vr(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Io=class extends Sn{constructor(t=new N,e=new N,n=new N,s=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new N){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Vr(t,s.x,r.x,a.x,o.x),Vr(t,s.y,r.y,a.y,o.y),Vr(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ta=class extends Sn{constructor(t=new bt,e=new bt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new bt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new bt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Lo=class extends Sn{constructor(t=new N,e=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new N){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new N){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ea=class extends Sn{constructor(t=new bt,e=new bt,n=new bt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new bt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(zr(t,s.x,r.x,a.x),zr(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Do=class extends Sn{constructor(t=new N,e=new N,n=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new N){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(zr(t,s.x,r.x,a.x),zr(t,s.y,r.y,a.y),zr(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},na=class extends Sn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new bt){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],f=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(qu(o,l.x,c.x,f.x,u.x),qu(o,l.y,c.y,f.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new bt().fromArray(s))}return this}},Yu=Object.freeze({__proto__:null,ArcCurve:Ro,CatmullRomCurve3:Po,CubicBezierCurve:Qr,CubicBezierCurve3:Io,EllipseCurve:ur,LineCurve:ta,LineCurve3:Lo,QuadraticBezierCurve:ea,QuadraticBezierCurve3:Do,SplineCurve:na}),No=class extends Sn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Yu[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let f=l[c];n&&n.equals(f)||(e.push(f),n=f)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Yu[s.type]().fromJSON(s))}return this}},ia=class extends No{constructor(t){super(),this.type="Path",this.currentPoint=new bt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new ta(this.currentPoint.clone(),new bt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new ea(this.currentPoint.clone(),new bt(t,e),new bt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new Qr(this.currentPoint.clone(),new bt(t,e),new bt(n,s),new bt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new na(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let c=this.currentPoint.x,f=this.currentPoint.y;return this.absellipse(t+c,e+f,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let c=new ur(t,e,n,s,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let f=c.getPoint(1);return this.currentPoint.copy(f),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},fr=class extends ia{constructor(t){super(t),this.uuid=_r(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new ia().fromJSON(s))}return this}};function jp(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Gf(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=im(i,t,r,e)),i.length>80*e){o=i[0],l=i[1];let f=o,u=l;for(let h=e;h<s;h+=e){let d=i[h],p=i[h+1];d<o&&(o=d),p<l&&(l=p),d>f&&(f=d),p>u&&(u=p)}c=Math.max(f-o,u-l),c=c!==0?32767/c:0}return sa(r,a,e,o,l,c,0),a}function Gf(i,t,e,n,s){let r;if(s===pm(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=Zu(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=Zu(a/n|0,i[a],i[a+1],r);return r&&dr(r,r.next)&&(aa(r),r=r.next),r}function bs(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(dr(e,e.next)||be(e.prev,e,e.next)===0)){if(aa(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function sa(i,t,e,n,s,r,a){if(!i)return;!a&&r&&lm(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?tm(i,n,s,r):Qp(i)){t.push(l.i,i.i,c.i),aa(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=em(bs(i),t),sa(i,t,e,n,s,r,2)):a===2&&nm(i,t,e,n,s,r):sa(bs(i),t,e,n,s,r,1);break}}}function Qp(i){let t=i.prev,e=i,n=i.next;if(be(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,f=Math.min(s,r,a),u=Math.min(o,l,c),h=Math.max(s,r,a),d=Math.max(o,l,c),p=n.next;for(;p!==t;){if(p.x>=f&&p.x<=h&&p.y>=u&&p.y<=d&&Br(s,o,r,l,a,c,p.x,p.y)&&be(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function tm(i,t,e,n){let s=i.prev,r=i,a=i.next;if(be(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,f=s.y,u=r.y,h=a.y,d=Math.min(o,l,c),p=Math.min(f,u,h),_=Math.max(o,l,c),m=Math.max(f,u,h),g=Qc(d,p,t,e,n),w=Qc(_,m,t,e,n),C=i.prevZ,b=i.nextZ;for(;C&&C.z>=g&&b&&b.z<=w;){if(C.x>=d&&C.x<=_&&C.y>=p&&C.y<=m&&C!==s&&C!==a&&Br(o,f,l,u,c,h,C.x,C.y)&&be(C.prev,C,C.next)>=0||(C=C.prevZ,b.x>=d&&b.x<=_&&b.y>=p&&b.y<=m&&b!==s&&b!==a&&Br(o,f,l,u,c,h,b.x,b.y)&&be(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;C&&C.z>=g;){if(C.x>=d&&C.x<=_&&C.y>=p&&C.y<=m&&C!==s&&C!==a&&Br(o,f,l,u,c,h,C.x,C.y)&&be(C.prev,C,C.next)>=0)return!1;C=C.prevZ}for(;b&&b.z<=w;){if(b.x>=d&&b.x<=_&&b.y>=p&&b.y<=m&&b!==s&&b!==a&&Br(o,f,l,u,c,h,b.x,b.y)&&be(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function em(i,t){let e=i;do{let n=e.prev,s=e.next.next;!dr(n,s)&&$f(n,e,e.next,s)&&ra(n,s)&&ra(s,n)&&(t.push(n.i,e.i,s.i),aa(e),aa(e.next),e=i=s),e=e.next}while(e!==i);return bs(e)}function nm(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&um(a,o)){let l=Xf(a,o);a=bs(a,a.next),l=bs(l,l.next),sa(a,t,e,n,s,r,0),sa(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function im(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=Gf(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(hm(c))}s.sort(sm);for(let r=0;r<s.length;r++)e=rm(s[r],e);return e}function sm(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function rm(i,t){let e=am(i,t);if(!e)return t;let n=Xf(e,i);return bs(n,n.next),bs(e,e.next)}function am(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(dr(i,e))return e;do{if(dr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,a=e.x<e.next.x?e:e.next,u===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,f=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Wf(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let u=Math.abs(s-e.y)/(n-e.x);ra(e,i)&&(u<f||u===f&&(e.x>a.x||e.x===a.x&&om(a,e)))&&(a=e,f=u)}e=e.next}while(e!==o);return a}function om(i,t){return be(i.prev,i,t.prev)<0&&be(t.next,i,i.next)<0}function lm(i,t,e,n){let s=i;do s.z===0&&(s.z=Qc(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,cm(s)}function cm(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function Qc(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function hm(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Wf(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function Br(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&Wf(i,t,e,n,s,r,a,o)}function um(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!fm(i,t)&&(ra(i,t)&&ra(t,i)&&dm(i,t)&&(be(i.prev,i,t.prev)||be(i,t.prev,t))||dr(i,t)&&be(i.prev,i,i.next)>0&&be(t.prev,t,t.next)>0)}function be(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function dr(i,t){return i.x===t.x&&i.y===t.y}function $f(i,t,e,n){let s=ro(be(i,t,e)),r=ro(be(i,t,n)),a=ro(be(e,n,i)),o=ro(be(e,n,t));return!!(s!==r&&a!==o||s===0&&so(i,e,t)||r===0&&so(i,n,t)||a===0&&so(e,i,n)||o===0&&so(e,t,n))}function so(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function ro(i){return i>0?1:i<0?-1:0}function fm(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&$f(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function ra(i,t){return be(i.prev,i,i.next)<0?be(i,t,i.next)>=0&&be(i,i.prev,t)>=0:be(i,t,i.prev)<0||be(i,i.next,t)<0}function dm(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Xf(i,t){let e=th(i.i,i.x,i.y),n=th(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Zu(i,t,e,n){let s=th(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function aa(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function th(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function pm(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var eh=class{static triangulate(t,e,n=2){return jp(t,e,n)}},tr=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Ju(t),Ku(n,t);let a=t.length;e.forEach(Ju);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,Ku(n,e[l]);let o=eh.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Ju(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Ku(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Gi=class i extends Be{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,f=l+1,u=t/o,h=e/l,d=[],p=[],_=[],m=[];for(let g=0;g<f;g++){let w=g*h-a;for(let C=0;C<c;C++){let b=C*u-r;p.push(b,-w,0),_.push(0,0,1),m.push(C/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let w=0;w<o;w++){let C=w+c*g,b=w+c*(g+1),R=w+1+c*(g+1),T=w+1+c*g;d.push(C,b,T),d.push(b,R,T)}this.setIndex(d),this.setAttribute("position",new fe(p,3)),this.setAttribute("normal",new fe(_,3)),this.setAttribute("uv",new fe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},oa=class i extends Be{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],f=[],u=t,h=(e-t)/s,d=new N,p=new bt;for(let _=0;_<=s;_++){for(let m=0;m<=n;m++){let g=r+m/n*a;d.x=u*Math.cos(g),d.y=u*Math.sin(g),l.push(d.x,d.y,d.z),c.push(0,0,1),p.x=(d.x/e+1)/2,p.y=(d.y/e+1)/2,f.push(p.x,p.y)}u+=h}for(let _=0;_<s;_++){let m=_*(n+1);for(let g=0;g<n;g++){let w=g+m,C=w,b=w+n+1,R=w+n+2,T=w+1;o.push(C,b,T),o.push(b,R,T)}}this.setIndex(o),this.setAttribute("position",new fe(l,3)),this.setAttribute("normal",new fe(c,3)),this.setAttribute("uv",new fe(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},la=class i extends Be{constructor(t=new fr([new bt(0,.5),new bt(-.5,-.5),new bt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let f=0;f<t.length;f++)c(t[f]),this.addGroup(o,l,f),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new fe(s,3)),this.setAttribute("normal",new fe(r,3)),this.setAttribute("uv",new fe(a,2));function c(f){let u=s.length/3,h=f.extractPoints(e),d=h.shape,p=h.holes;tr.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,g=p.length;m<g;m++){let w=p[m];tr.isClockWise(w)===!0&&(p[m]=w.reverse())}let _=tr.triangulateShape(d,p);for(let m=0,g=p.length;m<g;m++){let w=p[m];d=d.concat(w)}for(let m=0,g=d.length;m<g;m++){let w=d[m];s.push(w.x,w.y,0),r.push(0,0,1),a.push(w.x,w.y)}for(let m=0,g=_.length;m<g;m++){let w=_[m],C=w[0]+u,b=w[1]+u,R=w[2]+u;n.push(C,b,R),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return mm(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let a=e[t.shapes[s]];n.push(a)}return new i(n,t.curveSegments)}};function mm(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var ca=class i extends Be{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,f=[],u=new N,h=new N,d=[],p=[],_=[],m=[];for(let g=0;g<=n;g++){let w=[],C=g/n,b=a+C*o,R=t*Math.cos(b),T=Math.sqrt(t*t-R*R),M=0;g===0&&a===0?M=.5/e:g===n&&l===Math.PI&&(M=-.5/e);for(let x=0;x<=e;x++){let y=x/e,A=s+y*r;u.x=-T*Math.cos(A),u.y=R,u.z=T*Math.sin(A),p.push(u.x,u.y,u.z),h.copy(u).normalize(),_.push(h.x,h.y,h.z),m.push(y+M,1-C),w.push(c++)}f.push(w)}for(let g=0;g<n;g++)for(let w=0;w<e;w++){let C=f[g][w+1],b=f[g][w],R=f[g+1][w],T=f[g+1][w+1];(g!==0||a>0)&&d.push(C,b,T),(g!==n-1||l<Math.PI)&&d.push(b,R,T)}this.setIndex(d),this.setAttribute("position",new fe(p,3)),this.setAttribute("normal",new fe(_,3)),this.setAttribute("uv",new fe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function As(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(ju(s))s.isRenderTargetTexture?(Ut("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(ju(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function en(i){let t={};for(let e=0;e<i.length;e++){let n=As(i[e]);for(let s in n)t[s]=n[s]}return t}function ju(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function gm(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Rh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:te.workingColorSpace}var qf={clone:As,merge:en},xm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,_m=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,wn=class extends _i{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=xm,this.fragmentShader=_m,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=As(t.uniforms),this.uniformsGroups=gm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Ht().setHex(s.value);break;case"v2":this.uniforms[n].value=new bt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new N().fromArray(s.value);break;case"v4":this.uniforms[n].value=new ye().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Vt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ge().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Uo=class extends wn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Dn=class extends _i{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ht(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ht(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=kl,this.normalScale=new bt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xi,this.combine=Ko,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Fo=class extends _i{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Pf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ko=class extends _i{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function ao(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}var Wi=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Oo=class extends Wi{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:qc,endingEnd:qc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Yc:r=t,o=2*e-n;break;case Zc:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Yc:a=t,l=2*n-e;break;case Zc:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,f=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*f,this._offsetNext=a*f}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,f=this._offsetPrev,u=this._offsetNext,h=this._weightPrev,d=this._weightNext,p=(n-e)/(s-e),_=p*p,m=_*p,g=-h*m+2*h*_-h*p,w=(1+h)*m+(-1.5-2*h)*_+(-.5+h)*p+1,C=(-1-d)*m+(1.5+d)*_+.5*p,b=d*m-d*_;for(let R=0;R!==o;++R)r[R]=g*a[f+R]+w*a[c+R]+C*a[l+R]+b*a[u+R];return r}},Bo=class extends Wi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,f=(n-e)/(s-e),u=1-f;for(let h=0;h!==o;++h)r[h]=a[c+h]*u+a[l+h]*f;return r}},zo=class extends Wi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Vo=class extends Wi{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,f=this.inTangents,u=this.outTangents;if(!f||!u){let p=(n-e)/(s-e),_=1-p;for(let m=0;m!==o;++m)r[m]=a[c+m]*_+a[l+m]*p;return r}let h=o*2,d=t-1;for(let p=0;p!==o;++p){let _=a[c+p],m=a[l+p],g=d*h+p*2,w=u[g],C=u[g+1],b=t*h+p*2,R=f[b],T=f[b+1],M=(n-e)/(s-e),x,y,A,E,I;for(let L=0;L<8;L++){x=M*M,y=x*M,A=1-M,E=A*A,I=E*A;let D=I*e+3*E*M*w+3*A*x*R+y*s-n;if(Math.abs(D)<1e-10)break;let G=3*E*(w-e)+6*A*M*(R-w)+3*x*(s-R);if(Math.abs(G)<1e-10)break;M=M-D/G,M=Math.max(0,Math.min(1,M))}r[p]=I*_+3*E*M*C+3*A*x*T+y*m}return r}},Tn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ao(e,this.TimeBufferType),this.values=ao(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ao(t.times,Array),values:ao(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new zo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Bo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Oo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Vo(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Hr:e=this.InterpolantFactoryMethodDiscrete;break;case Mo:e=this.InterpolantFactoryMethodLinear;break;case co:e=this.InterpolantFactoryMethodSmooth;break;case Xc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ut("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Hr;case this.InterpolantFactoryMethodLinear:return Mo;case this.InterpolantFactoryMethodSmooth:return co;case this.InterpolantFactoryMethodBezier:return Xc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Ot("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ot("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Ot("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Ot("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Tp(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Ot("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===co,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],f=t[o+1];if(c!==f&&(o!==1||c!==t[0]))if(s)l=!0;else{let u=o*n,h=u-n,d=u+n;for(let p=0;p!==n;++p){let _=e[u+p];if(_!==e[h+p]||_!==e[d+p]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*n,h=a*n;for(let d=0;d!==n;++d)e[h+d]=e[u+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Tn.prototype.ValueTypeName="";Tn.prototype.TimeBufferType=Float32Array;Tn.prototype.ValueBufferType=Float32Array;Tn.prototype.DefaultInterpolation=Mo;var $i=class extends Tn{constructor(t,e,n){super(t,e,n)}};$i.prototype.ValueTypeName="bool";$i.prototype.ValueBufferType=Array;$i.prototype.DefaultInterpolation=Hr;$i.prototype.InterpolantFactoryMethodLinear=void 0;$i.prototype.InterpolantFactoryMethodSmooth=void 0;var Ho=class extends Tn{constructor(t,e,n,s){super(t,e,n,s)}};Ho.prototype.ValueTypeName="color";var Go=class extends Tn{constructor(t,e,n,s){super(t,e,n,s)}};Go.prototype.ValueTypeName="number";var Wo=class extends Wi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let f=c+o;c!==f;c+=4)ti.slerpFlat(r,0,a,c-o,a,c,l);return r}},ha=class extends Tn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Wo(this.times,this.values,this.getValueSize(),t)}};ha.prototype.ValueTypeName="quaternion";ha.prototype.InterpolantFactoryMethodSmooth=void 0;var Xi=class extends Tn{constructor(t,e,n){super(t,e,n)}};Xi.prototype.ValueTypeName="string";Xi.prototype.ValueBufferType=Array;Xi.prototype.DefaultInterpolation=Hr;Xi.prototype.InterpolantFactoryMethodLinear=void 0;Xi.prototype.InterpolantFactoryMethodSmooth=void 0;var $o=class extends Tn{constructor(t,e,n,s){super(t,e,n,s)}};$o.prototype.ValueTypeName="vector";var Xo=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(f){o++,r===!1&&s.onStart!==void 0&&s.onStart(f,a,o),r=!0},this.itemEnd=function(f){a++,s.onProgress!==void 0&&s.onProgress(f,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return f=f.normalize("NFC"),l?l(f):f},this.setURLModifier=function(f){return l=f,this},this.addHandler=function(f,u){return c.push(f,u),this},this.removeHandler=function(f){let u=c.indexOf(f);return u!==-1&&c.splice(u,2),this},this.getHandler=function(f){for(let u=0,h=c.length;u<h;u+=2){let d=c[u],p=c[u+1];if(d.global&&(d.lastIndex=0),d.test(f))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Yf=new Xo,qo=class{constructor(t){this.manager=t!==void 0?t:Yf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};qo.DEFAULT_MATERIAL_NAME="__DEFAULT";var ua=class extends Je{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ht(t),this.intensity=e}dispose(){this.dispatchEvent({type:"dispose"})}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Ms=class extends ua{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Je.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ht(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},$c=new ge,Qu=new N,tf=new N,nh=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new bt(512,512),this.mapType=xn,this.map=null,this.mapPass=null,this.matrix=new ge,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new or,this._frameExtents=new bt(1,1),this._viewportCount=1,this._viewports=[new ye(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Qu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Qu),tf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(tf),e.updateMatrixWorld(),$c.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix($c,e.coordinateSystem,e.reversedDepth),e.coordinateSystem===er||e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply($c)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},oo=new N,lo=new ti,Zn=new N,fa=class extends Je{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ge,this.projectionMatrix=new ge,this.projectionMatrixInverse=new ge,this.coordinateSystem=zn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(oo,lo,Zn),Zn.x===1&&Zn.y===1&&Zn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(oo,lo,Zn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(oo,lo,Zn),Zn.x===1&&Zn.y===1&&Zn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(oo,lo,Zn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Oi=new N,ef=new bt,nf=new bt,$e=class extends fa{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=So*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(vc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return So*2*Math.atan(Math.tan(vc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Oi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Oi.x,Oi.y).multiplyScalar(-t/Oi.z),Oi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Oi.x,Oi.y).multiplyScalar(-t/Oi.z)}getViewSize(t,e){return this.getViewBounds(t,ef,nf),e.subVectors(nf,ef)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(vc*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var pr=class extends fa{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=f*this.view.offsetY,l=o-f*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},ih=class extends nh{constructor(){super(new pr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ss=class extends ua{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Je.DEFAULT_UP),this.updateMatrix(),this.target=new Je,this.shadow=new ih}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Ks=-90,js=1,Yo=class extends Je{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new $e(Ks,js,t,e);s.layers=this.layers,this.add(s);let r=new $e(Ks,js,t,e);r.layers=this.layers,this.add(r);let a=new $e(Ks,js,t,e);a.layers=this.layers,this.add(a);let o=new $e(Ks,js,t,e);o.layers=this.layers,this.add(o);let l=new $e(Ks,js,t,e);l.layers=this.layers,this.add(l);let c=new $e(Ks,js,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===zn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===er)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,f]=this.children,u=t.getRenderTarget(),h=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,f),t.setRenderTarget(u,h,d),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Zo=class extends $e{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var Ph="\\[\\]\\.:\\/",vm=new RegExp("["+Ph+"]","g"),Ih="[^"+Ph+"]",ym="[^"+Ph.replace("\\.","")+"]",bm=/((?:WC+[\/:])*)/.source.replace("WC",Ih),Mm=/(WCOD+)?/.source.replace("WCOD",ym),Sm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ih),wm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ih),Tm=new RegExp("^"+bm+Mm+Sm+wm+"$"),Am=["material","materials","bones","map"],sh=class{constructor(t,e,n){let s=n||ve.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ve=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(vm,"")}static parseTrackName(t){let e=Tm.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Am.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Ut("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Ot("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Ot("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Ot("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let f=0;f<t.length;f++)if(t[f].name===c){c=f;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Ot("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Ot("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Ot("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Ot("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Ot("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Ot("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Ot("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ve.Composite=sh;ve.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ve.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ve.prototype.GetterByBindingType=[ve.prototype._getValue_direct,ve.prototype._getValue_array,ve.prototype._getValue_arrayElement,ve.prototype._getValue_toArray];ve.prototype.SetterByBindingTypeAndVersioning=[[ve.prototype._setValue_direct,ve.prototype._setValue_direct_setNeedsUpdate,ve.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ve.prototype._setValue_array,ve.prototype._setValue_array_setNeedsUpdate,ve.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ve.prototype._setValue_arrayElement,ve.prototype._setValue_arrayElement_setNeedsUpdate,ve.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ve.prototype._setValue_fromArray,ve.prototype._setValue_fromArray_setNeedsUpdate,ve.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ry=new Float32Array(1);var sf=new ge,da=class{constructor(t,e,n=0,s=1/0){this.ray=new ar(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new sr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Ot("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return sf.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(sf),this}intersectObject(t,e=!0,n=[]){return rh(t,this,n,e),n.sort(rf),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)rh(t[s],this,n,e);return n.sort(rf),n}};function rf(i,t){return i.distance-t.distance}function rh(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)rh(r[a],t,e,!0)}}var kh=class kh{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};kh.prototype.isMatrix2=!0;var ah=kh;function Lh(i,t,e,n){let s=Em(n);switch(e){case Sh:return i*t;case Th:return i*t/s.components*s.byteLength;case sl:return i*t/s.components*s.byteLength;case Ji:return i*t*2/s.components*s.byteLength;case rl:return i*t*2/s.components*s.byteLength;case wh:return i*t*3/s.components*s.byteLength;case Nn:return i*t*4/s.components*s.byteLength;case al:return i*t*4/s.components*s.byteLength;case ga:case xa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case _a:case va:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ll:case hl:return Math.max(i,16)*Math.max(t,8)/4;case ol:case cl:return Math.max(i,8)*Math.max(t,8)/2;case ul:case fl:case pl:case ml:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case dl:case ya:case gl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case xl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case _l:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case vl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case yl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case bl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Ml:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Sl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case wl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Tl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Al:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case El:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Cl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Rl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Pl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Il:case Ll:case Dl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Nl:case Ul:return Math.ceil(i/4)*Math.ceil(t/4)*8;case ba:case Fl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Em(i){switch(i){case xn:case vh:return{byteLength:1,components:1};case gr:case yh:case ii:return{byteLength:2,components:1};case nl:case il:return{byteLength:2,components:4};case Hn:case el:case Gn:return{byteLength:4,components:1};case bh:case Mh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"185"}}));typeof window<"u"&&(window.__THREE__?Ut("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="185");function xd(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Rm(i){let t=new WeakMap;function e(o,l){let c=o.array,f=o.usage,u=c.byteLength,h=i.createBuffer();i.bindBuffer(l,h),i.bufferData(l,c,f),o.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){let f=l.array,u=l.updateRanges;if(i.bindBuffer(c,o),u.length===0)i.bufferSubData(c,0,f);else{u.sort((d,p)=>d.start-p.start);let h=0;for(let d=1;d<u.length;d++){let p=u[h],_=u[d];_.start<=p.start+p.count+1?p.count=Math.max(p.count,_.start+_.count-p.start):(++h,u[h]=_)}u.length=h+1;for(let d=0,p=u.length;d<p;d++){let _=u[d];i.bufferSubData(c,_.start*f.BYTES_PER_ELEMENT,f,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let f=t.get(o);(!f||f.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Pm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Im=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Lm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Dm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Nm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Um=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Fm=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,km=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Om=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Bm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,zm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Vm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Hm=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Gm=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Wm=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,$m=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Xm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,qm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ym=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Zm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Jm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Km=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,jm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,Qm=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,t0=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,e0=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,n0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,i0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,s0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,r0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,a0="gl_FragColor = linearToOutputTexel( gl_FragColor );",o0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,l0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,c0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,h0=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,u0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,f0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,d0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,p0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,m0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,g0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,x0=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,_0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,v0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,y0=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,b0=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,M0=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,S0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,w0=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,T0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,A0=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,E0=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,C0=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
		vec3 iridescenceFresnelDielectric;
		vec3 iridescenceFresnelMetallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
vec3 BRDF_GGX_Multiscatter( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 singleScatter = BRDF_GGX( lightDir, viewDir, normal, material );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 dfgV = texture2D( dfgLUT, vec2( material.roughness, dotNV ) ).rg;
	vec2 dfgL = texture2D( dfgLUT, vec2( material.roughness, dotNL ) ).rg;
	vec3 FssEss_V = material.specularColorBlended * dfgV.x + material.specularF90 * dfgV.y;
	vec3 FssEss_L = material.specularColorBlended * dfgL.x + material.specularF90 * dfgL.y;
	float Ess_V = dfgV.x + dfgV.y;
	float Ess_L = dfgL.x + dfgL.y;
	float Ems_V = 1.0 - Ess_V;
	float Ems_L = 1.0 - Ess_L;
	vec3 Favg = material.specularColorBlended + ( 1.0 - material.specularColorBlended ) * 0.047619;
	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg + EPSILON );
	float compensationFactor = Ems_V * Ems_L;
	vec3 multiScatter = Fms * compensationFactor;
	return singleScatter + multiScatter;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnelDielectric, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceFresnelMetallic, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,R0=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( material.iridescenceFresnelDielectric, material.iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,P0=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,I0=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,L0=`#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 resMinusOne = res - 1.0;
	vec3 probeSpacing = gridRange / resMinusOne;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
	uvw = uvw * resMinusOne / res + 0.5 / res;
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,D0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,N0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,U0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,F0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,k0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,O0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,B0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,z0=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,V0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,H0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,G0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,W0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,$0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,X0=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,q0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Y0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Z0=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,J0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,K0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,j0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Q0=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,tg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,eg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ng=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ig=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,sg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,rg=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,ag=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,og=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,lg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,cg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,hg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ug=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,fg=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,dg=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,pg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,mg=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,gg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,xg=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,_g=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,vg=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,yg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,bg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Mg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Sg=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,wg=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Tg=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Ag=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Eg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Cg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Rg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Pg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ig=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Lg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Dg=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ng=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ug=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Fg=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,kg=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Og=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Bg=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,zg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Vg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Hg=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Gg=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Wg=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,$g=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Xg=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,qg=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Yg=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Zg=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Jg=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Kg=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,jg=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Qg=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,tx=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,ex=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,nx=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,ix=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,sx=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,rx=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,ax=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,ox=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,lx=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,cx=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,qt={alphahash_fragment:Pm,alphahash_pars_fragment:Im,alphamap_fragment:Lm,alphamap_pars_fragment:Dm,alphatest_fragment:Nm,alphatest_pars_fragment:Um,aomap_fragment:Fm,aomap_pars_fragment:km,batching_pars_vertex:Om,batching_vertex:Bm,begin_vertex:zm,beginnormal_vertex:Vm,bsdfs:Hm,iridescence_fragment:Gm,bumpmap_pars_fragment:Wm,clipping_planes_fragment:$m,clipping_planes_pars_fragment:Xm,clipping_planes_pars_vertex:qm,clipping_planes_vertex:Ym,color_fragment:Zm,color_pars_fragment:Jm,color_pars_vertex:Km,color_vertex:jm,common:Qm,cube_uv_reflection_fragment:t0,defaultnormal_vertex:e0,displacementmap_pars_vertex:n0,displacementmap_vertex:i0,emissivemap_fragment:s0,emissivemap_pars_fragment:r0,colorspace_fragment:a0,colorspace_pars_fragment:o0,envmap_fragment:l0,envmap_common_pars_fragment:c0,envmap_pars_fragment:h0,envmap_pars_vertex:u0,envmap_physical_pars_fragment:M0,envmap_vertex:f0,fog_vertex:d0,fog_pars_vertex:p0,fog_fragment:m0,fog_pars_fragment:g0,gradientmap_pars_fragment:x0,lightmap_pars_fragment:_0,lights_lambert_fragment:v0,lights_lambert_pars_fragment:y0,lights_pars_begin:b0,lights_toon_fragment:S0,lights_toon_pars_fragment:w0,lights_phong_fragment:T0,lights_phong_pars_fragment:A0,lights_physical_fragment:E0,lights_physical_pars_fragment:C0,lights_fragment_begin:R0,lights_fragment_maps:P0,lights_fragment_end:I0,lightprobes_pars_fragment:L0,logdepthbuf_fragment:D0,logdepthbuf_pars_fragment:N0,logdepthbuf_pars_vertex:U0,logdepthbuf_vertex:F0,map_fragment:k0,map_pars_fragment:O0,map_particle_fragment:B0,map_particle_pars_fragment:z0,metalnessmap_fragment:V0,metalnessmap_pars_fragment:H0,morphinstance_vertex:G0,morphcolor_vertex:W0,morphnormal_vertex:$0,morphtarget_pars_vertex:X0,morphtarget_vertex:q0,normal_fragment_begin:Y0,normal_fragment_maps:Z0,normal_pars_fragment:J0,normal_pars_vertex:K0,normal_vertex:j0,normalmap_pars_fragment:Q0,clearcoat_normal_fragment_begin:tg,clearcoat_normal_fragment_maps:eg,clearcoat_pars_fragment:ng,iridescence_pars_fragment:ig,opaque_fragment:sg,packing:rg,premultiplied_alpha_fragment:ag,project_vertex:og,dithering_fragment:lg,dithering_pars_fragment:cg,roughnessmap_fragment:hg,roughnessmap_pars_fragment:ug,shadowmap_pars_fragment:fg,shadowmap_pars_vertex:dg,shadowmap_vertex:pg,shadowmask_pars_fragment:mg,skinbase_vertex:gg,skinning_pars_vertex:xg,skinning_vertex:_g,skinnormal_vertex:vg,specularmap_fragment:yg,specularmap_pars_fragment:bg,tonemapping_fragment:Mg,tonemapping_pars_fragment:Sg,transmission_fragment:wg,transmission_pars_fragment:Tg,uv_pars_fragment:Ag,uv_pars_vertex:Eg,uv_vertex:Cg,worldpos_vertex:Rg,background_vert:Pg,background_frag:Ig,backgroundCube_vert:Lg,backgroundCube_frag:Dg,cube_vert:Ng,cube_frag:Ug,depth_vert:Fg,depth_frag:kg,distance_vert:Og,distance_frag:Bg,equirect_vert:zg,equirect_frag:Vg,linedashed_vert:Hg,linedashed_frag:Gg,meshbasic_vert:Wg,meshbasic_frag:$g,meshlambert_vert:Xg,meshlambert_frag:qg,meshmatcap_vert:Yg,meshmatcap_frag:Zg,meshnormal_vert:Jg,meshnormal_frag:Kg,meshphong_vert:jg,meshphong_frag:Qg,meshphysical_vert:tx,meshphysical_frag:ex,meshtoon_vert:nx,meshtoon_frag:ix,points_vert:sx,points_frag:rx,shadow_vert:ax,shadow_frag:ox,sprite_vert:lx,sprite_frag:cx},pt={common:{diffuse:{value:new Ht(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Vt},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Vt}},envmap:{envMap:{value:null},envMapRotation:{value:new Vt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Vt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Vt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Vt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Vt},normalScale:{value:new bt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Vt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Vt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Vt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Vt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ht(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new N},probesMax:{value:new N},probesResolution:{value:new N}},points:{diffuse:{value:new Ht(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0},uvTransform:{value:new Vt}},sprite:{diffuse:{value:new Ht(16777215)},opacity:{value:1},center:{value:new bt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Vt},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0}}},ri={basic:{uniforms:en([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.fog]),vertexShader:qt.meshbasic_vert,fragmentShader:qt.meshbasic_frag},lambert:{uniforms:en([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,pt.lights,{emissive:{value:new Ht(0)},envMapIntensity:{value:1}}]),vertexShader:qt.meshlambert_vert,fragmentShader:qt.meshlambert_frag},phong:{uniforms:en([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,pt.lights,{emissive:{value:new Ht(0)},specular:{value:new Ht(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:qt.meshphong_vert,fragmentShader:qt.meshphong_frag},standard:{uniforms:en([pt.common,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.roughnessmap,pt.metalnessmap,pt.fog,pt.lights,{emissive:{value:new Ht(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:qt.meshphysical_vert,fragmentShader:qt.meshphysical_frag},toon:{uniforms:en([pt.common,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.gradientmap,pt.fog,pt.lights,{emissive:{value:new Ht(0)}}]),vertexShader:qt.meshtoon_vert,fragmentShader:qt.meshtoon_frag},matcap:{uniforms:en([pt.common,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,{matcap:{value:null}}]),vertexShader:qt.meshmatcap_vert,fragmentShader:qt.meshmatcap_frag},points:{uniforms:en([pt.points,pt.fog]),vertexShader:qt.points_vert,fragmentShader:qt.points_frag},dashed:{uniforms:en([pt.common,pt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:qt.linedashed_vert,fragmentShader:qt.linedashed_frag},depth:{uniforms:en([pt.common,pt.displacementmap]),vertexShader:qt.depth_vert,fragmentShader:qt.depth_frag},normal:{uniforms:en([pt.common,pt.bumpmap,pt.normalmap,pt.displacementmap,{opacity:{value:1}}]),vertexShader:qt.meshnormal_vert,fragmentShader:qt.meshnormal_frag},sprite:{uniforms:en([pt.sprite,pt.fog]),vertexShader:qt.sprite_vert,fragmentShader:qt.sprite_frag},background:{uniforms:{uvTransform:{value:new Vt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:qt.background_vert,fragmentShader:qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Vt}},vertexShader:qt.backgroundCube_vert,fragmentShader:qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:qt.cube_vert,fragmentShader:qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:qt.equirect_vert,fragmentShader:qt.equirect_frag},distance:{uniforms:en([pt.common,pt.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:qt.distance_vert,fragmentShader:qt.distance_frag},shadow:{uniforms:en([pt.lights,pt.fog,{color:{value:new Ht(0)},opacity:{value:1}}]),vertexShader:qt.shadow_vert,fragmentShader:qt.shadow_frag}};ri.physical={uniforms:en([ri.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Vt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Vt},clearcoatNormalScale:{value:new bt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Vt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Vt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Vt},sheen:{value:0},sheenColor:{value:new Ht(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Vt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Vt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Vt},transmissionSamplerSize:{value:new bt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Vt},attenuationDistance:{value:0},attenuationColor:{value:new Ht(0)},specularColor:{value:new Ht(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Vt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Vt},anisotropyVector:{value:new bt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Vt}}]),vertexShader:qt.meshphysical_vert,fragmentShader:qt.meshphysical_frag};var zl={r:0,b:0,g:0},hx=new ge,_d=new Vt;_d.set(-1,0,0,0,1,0,0,0,1);function ux(i,t,e,n,s,r){let a=new Ht(0),o=s===!0?0:1,l,c,f=null,u=0,h=null;function d(w){let C=w.isScene===!0?w.background:null;if(C&&C.isTexture){let b=w.backgroundBlurriness>0;C=t.get(C,b)}return C}function p(w){let C=!1,b=d(w);b===null?m(a,o):b&&b.isColor&&(m(b,1),C=!0);let R=i.xr.getEnvironmentBlendMode();R==="additive"?e.buffers.color.setClear(0,0,0,1,r):R==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||C)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(w,C){let b=d(C);b&&(b.isCubeTexture||b.mapping===pa)?(c===void 0&&(c=new xe(new hr(1,1,1),new wn({name:"BackgroundCubeMaterial",uniforms:As(ri.backgroundCube.uniforms),vertexShader:ri.backgroundCube.vertexShader,fragmentShader:ri.backgroundCube.fragmentShader,side:on,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(R,T,M){this.matrixWorld.copyPosition(M.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=b,c.material.uniforms.backgroundBlurriness.value=C.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(hx.makeRotationFromEuler(C.backgroundRotation)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(_d),c.material.toneMapped=te.getTransfer(b.colorSpace)!==ae,(f!==b||u!==b.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,f=b,u=b.version,h=i.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new xe(new Gi(2,2),new wn({name:"BackgroundMaterial",uniforms:As(ri.background.uniforms),vertexShader:ri.background.vertexShader,fragmentShader:ri.background.fragmentShader,side:gi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,l.material.toneMapped=te.getTransfer(b.colorSpace)!==ae,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(f!==b||u!==b.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,f=b,u=b.version,h=i.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function m(w,C){w.getRGB(zl,Rh(i)),e.buffers.color.setClear(zl.r,zl.g,zl.b,C,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(w,C=1){a.set(w),o=C,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(w){o=w,m(a,o)},render:p,addToRenderList:_,dispose:g}}function fx(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null),r=s,a=!1;function o(E,I,L,z,D){let G=!1,O=u(E,z,L,I);r!==O&&(r=O,c(r.object)),G=d(E,z,L,D),G&&p(E,z,L,D),D!==null&&t.update(D,i.ELEMENT_ARRAY_BUFFER),(G||a)&&(a=!1,b(E,I,L,z),D!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(D).buffer))}function l(){return i.createVertexArray()}function c(E){return i.bindVertexArray(E)}function f(E){return i.deleteVertexArray(E)}function u(E,I,L,z){let D=z.wireframe===!0,G=n[I.id];G===void 0&&(G={},n[I.id]=G);let O=E.isInstancedMesh===!0?E.id:0,X=G[O];X===void 0&&(X={},G[O]=X);let Q=X[L.id];Q===void 0&&(Q={},X[L.id]=Q);let at=Q[D];return at===void 0&&(at=h(l()),Q[D]=at),at}function h(E){let I=[],L=[],z=[];for(let D=0;D<e;D++)I[D]=0,L[D]=0,z[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:L,attributeDivisors:z,object:E,attributes:{},index:null}}function d(E,I,L,z){let D=r.attributes,G=I.attributes,O=0,X=L.getAttributes();for(let Q in X)if(X[Q].location>=0){let xt=D[Q],Mt=G[Q];if(Mt===void 0&&(Q==="instanceMatrix"&&E.instanceMatrix&&(Mt=E.instanceMatrix),Q==="instanceColor"&&E.instanceColor&&(Mt=E.instanceColor)),xt===void 0||xt.attribute!==Mt||Mt&&xt.data!==Mt.data)return!0;O++}return r.attributesNum!==O||r.index!==z}function p(E,I,L,z){let D={},G=I.attributes,O=0,X=L.getAttributes();for(let Q in X)if(X[Q].location>=0){let xt=G[Q];xt===void 0&&(Q==="instanceMatrix"&&E.instanceMatrix&&(xt=E.instanceMatrix),Q==="instanceColor"&&E.instanceColor&&(xt=E.instanceColor));let Mt={};Mt.attribute=xt,xt&&xt.data&&(Mt.data=xt.data),D[Q]=Mt,O++}r.attributes=D,r.attributesNum=O,r.index=z}function _(){let E=r.newAttributes;for(let I=0,L=E.length;I<L;I++)E[I]=0}function m(E){g(E,0)}function g(E,I){let L=r.newAttributes,z=r.enabledAttributes,D=r.attributeDivisors;L[E]=1,z[E]===0&&(i.enableVertexAttribArray(E),z[E]=1),D[E]!==I&&(i.vertexAttribDivisor(E,I),D[E]=I)}function w(){let E=r.newAttributes,I=r.enabledAttributes;for(let L=0,z=I.length;L<z;L++)I[L]!==E[L]&&(i.disableVertexAttribArray(L),I[L]=0)}function C(E,I,L,z,D,G,O){O===!0?i.vertexAttribIPointer(E,I,L,D,G):i.vertexAttribPointer(E,I,L,z,D,G)}function b(E,I,L,z){_();let D=z.attributes,G=L.getAttributes(),O=I.defaultAttributeValues;for(let X in G){let Q=G[X];if(Q.location>=0){let at=D[X];if(at===void 0&&(X==="instanceMatrix"&&E.instanceMatrix&&(at=E.instanceMatrix),X==="instanceColor"&&E.instanceColor&&(at=E.instanceColor)),at!==void 0){let xt=at.normalized,Mt=at.itemSize,Xt=t.get(at);if(Xt===void 0)continue;let _e=Xt.buffer,se=Xt.type,K=Xt.bytesPerElement,ot=se===i.INT||se===i.UNSIGNED_INT||at.gpuType===el;if(at.isInterleavedBufferAttribute){let it=at.data,zt=it.stride,Gt=at.offset;if(it.isInstancedInterleavedBuffer){for(let Ft=0;Ft<Q.locationSize;Ft++)g(Q.location+Ft,it.meshPerAttribute);E.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=it.meshPerAttribute*it.count)}else for(let Ft=0;Ft<Q.locationSize;Ft++)m(Q.location+Ft);i.bindBuffer(i.ARRAY_BUFFER,_e);for(let Ft=0;Ft<Q.locationSize;Ft++)C(Q.location+Ft,Mt/Q.locationSize,se,xt,zt*K,(Gt+Mt/Q.locationSize*Ft)*K,ot)}else{if(at.isInstancedBufferAttribute){for(let it=0;it<Q.locationSize;it++)g(Q.location+it,at.meshPerAttribute);E.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=at.meshPerAttribute*at.count)}else for(let it=0;it<Q.locationSize;it++)m(Q.location+it);i.bindBuffer(i.ARRAY_BUFFER,_e);for(let it=0;it<Q.locationSize;it++)C(Q.location+it,Mt/Q.locationSize,se,xt,Mt*K,Mt/Q.locationSize*it*K,ot)}}else if(O!==void 0){let xt=O[X];if(xt!==void 0)switch(xt.length){case 2:i.vertexAttrib2fv(Q.location,xt);break;case 3:i.vertexAttrib3fv(Q.location,xt);break;case 4:i.vertexAttrib4fv(Q.location,xt);break;default:i.vertexAttrib1fv(Q.location,xt)}}}}w()}function R(){y();for(let E in n){let I=n[E];for(let L in I){let z=I[L];for(let D in z){let G=z[D];for(let O in G)f(G[O].object),delete G[O];delete z[D]}}delete n[E]}}function T(E){if(n[E.id]===void 0)return;let I=n[E.id];for(let L in I){let z=I[L];for(let D in z){let G=z[D];for(let O in G)f(G[O].object),delete G[O];delete z[D]}}delete n[E.id]}function M(E){for(let I in n){let L=n[I];for(let z in L){let D=L[z];if(D[E.id]===void 0)continue;let G=D[E.id];for(let O in G)f(G[O].object),delete G[O];delete D[E.id]}}}function x(E){for(let I in n){let L=n[I],z=E.isInstancedMesh===!0?E.id:0,D=L[z];if(D!==void 0){for(let G in D){let O=D[G];for(let X in O)f(O[X].object),delete O[X];delete D[G]}delete L[z],Object.keys(L).length===0&&delete n[I]}}}function y(){A(),a=!0,r!==s&&(r=s,c(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:y,resetDefaultState:A,dispose:R,releaseStatesOfGeometry:T,releaseStatesOfObject:x,releaseStatesOfProgram:M,initAttributes:_,enableAttribute:m,disableUnusedAttributes:w}}function dx(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,f){f!==0&&(i.drawArraysInstanced(n,l,c,f),e.update(c,n,f))}function o(l,c,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,f);let h=0;for(let d=0;d<f;d++)h+=c[d];e.update(h,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function px(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let M=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(M.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(M){return!(M!==Nn&&n.convert(M)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(M){let x=M===ii&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(M!==xn&&n.convert(M)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&M!==Gn&&!x)}function l(M){if(M==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";M="mediump"}return M==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",f=l(c);f!==c&&(Ut("WebGLRenderer:",c,"not supported, using",f,"instead."),c=f);let u=e.logarithmicDepthBuffer===!0,h=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control");e.reversedDepthBuffer===!0&&h===!1&&Ut("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),w=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),C=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=i.getParameter(i.MAX_SAMPLES),T=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:h,maxTextures:d,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:w,maxVaryings:C,maxFragmentUniforms:b,maxSamples:R,samples:T}}function mx(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Jn,o=new Vt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,h){let d=u.length!==0||h||n!==0||s;return s=h,n=u.length,d},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,h){e=f(u,h,0)},this.setState=function(u,h,d){let p=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,g=i.get(u);if(!s||p===null||p.length===0||r&&!m)r?f(null):c();else{let w=r?0:n,C=w*4,b=g.clippingState||null;l.value=b,b=f(p,h,C,d);for(let R=0;R!==C;++R)b[R]=e[R];g.clippingState=b,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=w}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function f(u,h,d,p){let _=u!==null?u.length:0,m=null;if(_!==0){if(m=l.value,p!==!0||m===null){let g=d+_*4,w=h.matrixWorldInverse;o.getNormalMatrix(w),(m===null||m.length<g)&&(m=new Float32Array(g));for(let C=0,b=d;C!==_;++C,b+=4)a.copy(u[C]).applyMatrix4(w,o),a.normal.toArray(m,b),m[b+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}var Ki=4,Zf=[.125,.215,.35,.446,.526,.582],Es=20,gx=256,Ma=new pr,Jf=new Ht,Oh=null,Bh=0,zh=0,Vh=!1,xx=new N,Hl=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=xx}=r;Oh=this._renderer.getRenderTarget(),Bh=this._renderer.getActiveCubeFace(),zh=this._renderer.getActiveMipmapLevel(),Vh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,s,l,o),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Qf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=jf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodMeshes.length;t++)this._lodMeshes[t].geometry.dispose()}_cleanup(t){this._renderer.setRenderTarget(Oh,Bh,zh),this._renderer.xr.enabled=Vh,t.scissorTest=!1,vr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===qi||t.mapping===Ts?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Oh=this._renderer.getRenderTarget(),Bh=this._renderer.getActiveCubeFace(),zh=this._renderer.getActiveMipmapLevel(),Vh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Ze,minFilter:Ze,generateMipmaps:!1,type:ii,format:Nn,colorSpace:Gr,depthBuffer:!1},s=Kf(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Kf(t,e,n);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=_x(r)),this._blurMaterial=yx(r,t,e),this._ggxMaterial=vx(r,t,e)}return s}_compileMaterial(t){let e=new xe(new Be,t);this._renderer.compile(e,Ma)}_sceneToCubeUV(t,e,n,s,r){let l=new $e(90,1,e,n),c=[1,-1,1,1,1,1],f=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,d=u.toneMapping;u.getClearColor(Jf),u.toneMapping=Vn,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new xe(new hr,new vi({name:"PMREM.Background",side:on,depthWrite:!1,depthTest:!1})));let _=this._backgroundBox,m=_.material,g=!1,w=t.background;w?w.isColor&&(m.color.copy(w),t.background=null,g=!0):(m.color.copy(Jf),g=!0);for(let C=0;C<6;C++){let b=C%3;b===0?(l.up.set(0,c[C],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+f[C],r.y,r.z)):b===1?(l.up.set(0,0,c[C]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+f[C],r.z)):(l.up.set(0,c[C],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+f[C]));let R=this._cubeSize;vr(s,b*R,C>2?R:0,R,R),u.setRenderTarget(s),g&&u.render(_,l),u.render(t,l)}u.toneMapping=d,u.autoClear=h,t.background=w}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===qi||t.mapping===Ts;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Qf()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=jf());let r=s?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=r;let o=r.uniforms;o.envMap.value=t;let l=this._cubeSize;vr(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,Ma)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(t,r-1,r);e.autoClear=n}_applyGGXFilter(t,e,n){let s=this._renderer,r=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;let l=a.uniforms,c=n/(this._lodMeshes.length-1),f=e/(this._lodMeshes.length-1),u=Math.sqrt(c*c-f*f),h=0+c*1.25,d=u*h,{_lodMax:p}=this,_=this._sizeLods[n],m=3*_*(n>p-Ki?n-p+Ki:0),g=4*(this._cubeSize-_);l.envMap.value=t.texture,l.roughness.value=d,l.mipInt.value=p-e,vr(r,m,g,3*_,2*_),s.setRenderTarget(r),s.render(o,Ma),l.envMap.value=r.texture,l.roughness.value=0,l.mipInt.value=p-n,vr(t,m,g,3*_,2*_),s.setRenderTarget(t),s.render(o,Ma)}_blur(t,e,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&Ot("blur direction must be either latitudinal or longitudinal!");let f=3,u=this._lodMeshes[s];u.material=c;let h=c.uniforms,d=this._sizeLods[n]-1,p=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Es-1),_=r/p,m=isFinite(r)?1+Math.floor(f*_):Es;m>Es&&Ut(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Es}`);let g=[],w=0;for(let M=0;M<Es;++M){let x=M/_,y=Math.exp(-x*x/2);g.push(y),M===0?w+=y:M<m&&(w+=2*y)}for(let M=0;M<g.length;M++)g[M]=g[M]/w;h.envMap.value=t.texture,h.samples.value=m,h.weights.value=g,h.latitudinal.value=a==="latitudinal",o&&(h.poleAxis.value=o);let{_lodMax:C}=this;h.dTheta.value=p,h.mipInt.value=C-n;let b=this._sizeLods[s],R=3*b*(s>C-Ki?s-C+Ki:0),T=4*(this._cubeSize-b);vr(e,R,T,3*b,2*b),l.setRenderTarget(e),l.render(u,Ma)}};function _x(i){let t=[],e=[],n=[],s=i,r=i-Ki+1+Zf.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let l=1/o;a>i-Ki?l=Zf[a-i+Ki-1]:a===0&&(l=0),e.push(l);let c=1/(o-2),f=-c,u=1+c,h=[f,f,u,f,u,u,f,f,u,u,f,u],d=6,p=6,_=3,m=2,g=1,w=new Float32Array(_*p*d),C=new Float32Array(m*p*d),b=new Float32Array(g*p*d);for(let T=0;T<d;T++){let M=T%3*2/3-1,x=T>2?0:-1,y=[M,x,0,M+2/3,x,0,M+2/3,x+1,0,M,x,0,M+2/3,x+1,0,M,x+1,0];w.set(y,_*p*T),C.set(h,m*p*T);let A=[T,T,T,T,T,T];b.set(A,g*p*T)}let R=new Be;R.setAttribute("position",new Oe(w,_)),R.setAttribute("uv",new Oe(C,m)),R.setAttribute("faceIndex",new Oe(b,g)),n.push(new xe(R,null)),s>Ki&&s--}return{lodMeshes:n,sizeLods:t,sigmas:e}}function Kf(i,t,e){let n=new Mn(i,t,e);return n.texture.mapping=pa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function vr(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function vx(i,t,e){return new wn({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:gx,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:$l(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:ni,depthTest:!1,depthWrite:!1})}function yx(i,t,e){let n=new Float32Array(Es),s=new N(0,1,0);return new wn({name:"SphericalGaussianBlur",defines:{n:Es,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:$l(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:ni,depthTest:!1,depthWrite:!1})}function jf(){return new wn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:$l(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:ni,depthTest:!1,depthWrite:!1})}function Qf(){return new wn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:$l(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ni,depthTest:!1,depthWrite:!1})}function $l(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}var Gl=class extends Mn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Jr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new hr(5,5,5),r=new wn({name:"CubemapFromEquirect",uniforms:As(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:on,blending:ni});r.uniforms.tEquirect.value=e;let a=new xe(s,r),o=e.minFilter;return e.minFilter===Yi&&(e.minFilter=Ze),new Yo(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}};function bx(i){let t=new WeakMap,e=new WeakMap,n=null;function s(h,d=!1){return h==null?null:d?a(h):r(h)}function r(h){if(h&&h.isTexture){let d=h.mapping;if(d===jo||d===Qo)if(t.has(h)){let p=t.get(h).texture;return o(p,h.mapping)}else{let p=h.image;if(p&&p.height>0){let _=new Gl(p.height);return _.fromEquirectangularTexture(i,h),t.set(h,_),h.addEventListener("dispose",c),o(_.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture){let d=h.mapping,p=d===jo||d===Qo,_=d===qi||d===Ts;if(p||_){let m=e.get(h),g=m!==void 0?m.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==g)return n===null&&(n=new Hl(i)),m=p?n.fromEquirectangular(h,m):n.fromCubemap(h,m),m.texture.pmremVersion=h.pmremVersion,e.set(h,m),m.texture;if(m!==void 0)return m.texture;{let w=h.image;return p&&w&&w.height>0||_&&w&&l(w)?(n===null&&(n=new Hl(i)),m=p?n.fromEquirectangular(h):n.fromCubemap(h),m.texture.pmremVersion=h.pmremVersion,e.set(h,m),h.addEventListener("dispose",f),m.texture):null}}}return h}function o(h,d){return d===jo?h.mapping=qi:d===Qo&&(h.mapping=Ts),h}function l(h){let d=0,p=6;for(let _=0;_<p;_++)h[_]!==void 0&&d++;return d===p}function c(h){let d=h.target;d.removeEventListener("dispose",c);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function f(h){let d=h.target;d.removeEventListener("dispose",f);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function Mx(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&ms("WebGLRenderer: "+n+" extension not supported."),s}}}function Sx(i,t,e,n){let s={},r=new WeakMap;function a(u){let h=u.target;h.index!==null&&t.remove(h.index);for(let p in h.attributes)t.remove(h.attributes[p]);h.removeEventListener("dispose",a),delete s[h.id];let d=r.get(h);d&&(t.remove(d),r.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,e.memory.geometries--}function o(u,h){return s[h.id]===!0||(h.addEventListener("dispose",a),s[h.id]=!0,e.memory.geometries++),h}function l(u){let h=u.attributes;for(let d in h)t.update(h[d],i.ARRAY_BUFFER)}function c(u){let h=[],d=u.index,p=u.attributes.position,_=0;if(p===void 0)return;if(d!==null){let w=d.array;_=d.version;for(let C=0,b=w.length;C<b;C+=3){let R=w[C+0],T=w[C+1],M=w[C+2];h.push(R,T,T,M,M,R)}}else{let w=p.array;_=p.version;for(let C=0,b=w.length/3-1;C<b;C+=3){let R=C+0,T=C+1,M=C+2;h.push(R,T,T,M,M,R)}}let m=new(p.count>=65535?Yr:qr)(h,1);m.version=_;let g=r.get(u);g&&t.remove(g),r.set(u,m)}function f(u){let h=r.get(u);if(h){let d=u.index;d!==null&&h.version<d.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:f}}function wx(i,t,e){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,h){i.drawElements(n,h,r,u*a),e.update(h,n,1)}function c(u,h,d){d!==0&&(i.drawElementsInstanced(n,h,r,u*a,d),e.update(h,n,d))}function f(u,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,u,0,d);let _=0;for(let m=0;m<d;m++)_+=h[m];e.update(_,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=f}function Tx(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Ot("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Ax(i,t,e){let n=new WeakMap,s=new ye;function r(a,o,l){let c=a.morphTargetInfluences,f=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=f!==void 0?f.length:0,h=n.get(o);if(h===void 0||h.count!==u){let y=function(){M.dispose(),n.delete(o),o.removeEventListener("dispose",y)};h!==void 0&&h.texture.dispose();let d=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],w=o.morphAttributes.color||[],C=0;d===!0&&(C=1),p===!0&&(C=2),_===!0&&(C=3);let b=o.attributes.position.count*C,R=1;b>t.maxTextureSize&&(R=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let T=new Float32Array(b*R*4*u),M=new Xr(T,b,R,u);M.type=Gn,M.needsUpdate=!0;let x=C*4;for(let A=0;A<u;A++){let E=m[A],I=g[A],L=w[A],z=b*R*4*A;for(let D=0;D<E.count;D++){let G=D*x;d===!0&&(s.fromBufferAttribute(E,D),T[z+G+0]=s.x,T[z+G+1]=s.y,T[z+G+2]=s.z,T[z+G+3]=0),p===!0&&(s.fromBufferAttribute(I,D),T[z+G+4]=s.x,T[z+G+5]=s.y,T[z+G+6]=s.z,T[z+G+7]=0),_===!0&&(s.fromBufferAttribute(L,D),T[z+G+8]=s.x,T[z+G+9]=s.y,T[z+G+10]=s.z,T[z+G+11]=L.itemSize===4?s.w:1)}}h={count:u,texture:M,size:new bt(b,R)},n.set(o,h),o.addEventListener("dispose",y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let d=0;for(let _=0;_<c.length;_++)d+=c[_];let p=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",h.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function Ex(i,t,e,n,s){let r=new WeakMap;function a(c){let f=s.render.frame,u=c.geometry,h=t.get(c,u);if(r.get(h)!==f&&(t.update(h),r.set(h,f)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==f&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,f))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==f&&(d.update(),r.set(d,f))}return h}function o(){r=new WeakMap}function l(c){let f=c.target;f.removeEventListener("dispose",l),n.releaseStatesOfObject(f),e.remove(f.instanceMatrix),f.instanceColor!==null&&e.remove(f.instanceColor)}return{update:a,dispose:o}}var Cx={[uh]:"LINEAR_TONE_MAPPING",[fh]:"REINHARD_TONE_MAPPING",[dh]:"CINEON_TONE_MAPPING",[ph]:"ACES_FILMIC_TONE_MAPPING",[gh]:"AGX_TONE_MAPPING",[xh]:"NEUTRAL_TONE_MAPPING",[mh]:"CUSTOM_TONE_MAPPING"};function Rx(i,t,e,n,s,r){let a=new Mn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,depthTexture:s?new yi(t,e):void 0}),o=new Mn(t,e,{type:ii,depthBuffer:!1,stencilBuffer:!1}),l=new Be;l.setAttribute("position",new fe([-1,3,0,-1,-1,0,3,-1,0],3)),l.setAttribute("uv",new fe([0,2,0,0,2,0],2));let c=new Uo({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new xe(l,c),u=new pr(-1,1,1,-1,0,1),h=null,d=null,p=!1,_,m=null,g=[],w=!1;this.setSize=function(C,b){a.setSize(C,b),o.setSize(C,b);for(let R=0;R<g.length;R++){let T=g[R];T.setSize&&T.setSize(C,b)}},this.setEffects=function(C){g=C,w=g.length>0&&g[0].isRenderPass===!0;let b=a.width,R=a.height;for(let T=0;T<g.length;T++){let M=g[T];M.setSize&&M.setSize(b,R)}},this.begin=function(C,b){if(p||C.toneMapping===Vn&&g.length===0)return!1;if(m=b,b!==null){let R=b.width,T=b.height;(a.width!==R||a.height!==T)&&this.setSize(R,T)}return w===!1&&C.setRenderTarget(a),_=C.toneMapping,C.toneMapping=Vn,!0},this.hasRenderPass=function(){return w},this.end=function(C,b){C.toneMapping=_,p=!0;let R=a,T=o;for(let M=0;M<g.length;M++){let x=g[M];if(x.enabled!==!1&&(x.render(C,T,R,b),x.needsSwap!==!1)){let y=R;R=T,T=y}}if(h!==C.outputColorSpace||d!==C.toneMapping){h=C.outputColorSpace,d=C.toneMapping,c.defines={},te.getTransfer(h)===ae&&(c.defines.SRGB_TRANSFER="");let M=Cx[d];M&&(c.defines[M]=""),c.needsUpdate=!0}c.uniforms.tDiffuse.value=R.texture,C.setRenderTarget(m),C.render(f,u),m=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.depthTexture&&a.depthTexture.dispose(),a.dispose(),o.dispose(),l.dispose(),c.dispose()}}var vd=new an,Wh=new yi(1,1),yd=new Xr,bd=new Ao,Md=new Jr,td=[],ed=[],nd=new Float32Array(16),id=new Float32Array(9),sd=new Float32Array(4);function br(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=td[s];if(r===void 0&&(r=new Float32Array(s),td[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function ze(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ve(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Xl(i,t){let e=ed[t];e===void 0&&(e=new Int32Array(t),ed[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Px(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Ix(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ze(e,t))return;i.uniform2fv(this.addr,t),Ve(e,t)}}function Lx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ze(e,t))return;i.uniform3fv(this.addr,t),Ve(e,t)}}function Dx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ze(e,t))return;i.uniform4fv(this.addr,t),Ve(e,t)}}function Nx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ze(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ve(e,t)}else{if(ze(e,n))return;sd.set(n),i.uniformMatrix2fv(this.addr,!1,sd),Ve(e,n)}}function Ux(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ze(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ve(e,t)}else{if(ze(e,n))return;id.set(n),i.uniformMatrix3fv(this.addr,!1,id),Ve(e,n)}}function Fx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ze(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ve(e,t)}else{if(ze(e,n))return;nd.set(n),i.uniformMatrix4fv(this.addr,!1,nd),Ve(e,n)}}function kx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Ox(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ze(e,t))return;i.uniform2iv(this.addr,t),Ve(e,t)}}function Bx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ze(e,t))return;i.uniform3iv(this.addr,t),Ve(e,t)}}function zx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ze(e,t))return;i.uniform4iv(this.addr,t),Ve(e,t)}}function Vx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Hx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ze(e,t))return;i.uniform2uiv(this.addr,t),Ve(e,t)}}function Gx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ze(e,t))return;i.uniform3uiv(this.addr,t),Ve(e,t)}}function Wx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ze(e,t))return;i.uniform4uiv(this.addr,t),Ve(e,t)}}function $x(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Wh.compareFunction=e.isReversedDepthBuffer()?Bl:Ol,r=Wh):r=vd,e.setTexture2D(t||r,s)}function Xx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||bd,s)}function qx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Md,s)}function Yx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||yd,s)}function Zx(i){switch(i){case 5126:return Px;case 35664:return Ix;case 35665:return Lx;case 35666:return Dx;case 35674:return Nx;case 35675:return Ux;case 35676:return Fx;case 5124:case 35670:return kx;case 35667:case 35671:return Ox;case 35668:case 35672:return Bx;case 35669:case 35673:return zx;case 5125:return Vx;case 36294:return Hx;case 36295:return Gx;case 36296:return Wx;case 35678:case 36198:case 36298:case 36306:case 35682:return $x;case 35679:case 36299:case 36307:return Xx;case 35680:case 36300:case 36308:case 36293:return qx;case 36289:case 36303:case 36311:case 36292:return Yx}}function Jx(i,t){i.uniform1fv(this.addr,t)}function Kx(i,t){let e=br(t,this.size,2);i.uniform2fv(this.addr,e)}function jx(i,t){let e=br(t,this.size,3);i.uniform3fv(this.addr,e)}function Qx(i,t){let e=br(t,this.size,4);i.uniform4fv(this.addr,e)}function t_(i,t){let e=br(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function e_(i,t){let e=br(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function n_(i,t){let e=br(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function i_(i,t){i.uniform1iv(this.addr,t)}function s_(i,t){i.uniform2iv(this.addr,t)}function r_(i,t){i.uniform3iv(this.addr,t)}function a_(i,t){i.uniform4iv(this.addr,t)}function o_(i,t){i.uniform1uiv(this.addr,t)}function l_(i,t){i.uniform2uiv(this.addr,t)}function c_(i,t){i.uniform3uiv(this.addr,t)}function h_(i,t){i.uniform4uiv(this.addr,t)}function u_(i,t,e){let n=this.cache,s=t.length,r=Xl(e,s);ze(n,r)||(i.uniform1iv(this.addr,r),Ve(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Wh:a=vd;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function f_(i,t,e){let n=this.cache,s=t.length,r=Xl(e,s);ze(n,r)||(i.uniform1iv(this.addr,r),Ve(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||bd,r[a])}function d_(i,t,e){let n=this.cache,s=t.length,r=Xl(e,s);ze(n,r)||(i.uniform1iv(this.addr,r),Ve(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||Md,r[a])}function p_(i,t,e){let n=this.cache,s=t.length,r=Xl(e,s);ze(n,r)||(i.uniform1iv(this.addr,r),Ve(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||yd,r[a])}function m_(i){switch(i){case 5126:return Jx;case 35664:return Kx;case 35665:return jx;case 35666:return Qx;case 35674:return t_;case 35675:return e_;case 35676:return n_;case 5124:case 35670:return i_;case 35667:case 35671:return s_;case 35668:case 35672:return r_;case 35669:case 35673:return a_;case 5125:return o_;case 36294:return l_;case 36295:return c_;case 36296:return h_;case 35678:case 36198:case 36298:case 36306:case 35682:return u_;case 35679:case 36299:case 36307:return f_;case 35680:case 36300:case 36308:case 36293:return d_;case 36289:case 36303:case 36311:case 36292:return p_}}var $h=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Zx(e.type)}},Xh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=m_(e.type)}},qh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Hh=/(\w+)(\])?(\[|\.)?/g;function rd(i,t){i.seq.push(t),i.map[t.id]=t}function g_(i,t,e){let n=i.name,s=n.length;for(Hh.lastIndex=0;;){let r=Hh.exec(n),a=Hh.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){rd(e,c===void 0?new $h(o,i,t):new Xh(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new qh(o),rd(e,u)),e=u}}}var yr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);g_(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function ad(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var x_=37297,__=0;function v_(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var od=new Vt;function y_(i){te._getMatrix(od,te.workingColorSpace,i);let t=`mat3( ${od.elements.map(e=>e.toFixed(4))} )`;switch(te.getTransfer(i)){case Wr:return[t,"LinearTransferOETF"];case ae:return[t,"sRGBTransferOETF"];default:return Ut("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function ld(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+v_(i.getShaderSource(t),o)}else return r}function b_(i,t){let e=y_(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}var M_={[uh]:"Linear",[fh]:"Reinhard",[dh]:"Cineon",[ph]:"ACESFilmic",[gh]:"AgX",[xh]:"Neutral",[mh]:"Custom"};function S_(i,t){let e=M_[t];return e===void 0?(Ut("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Vl=new N;function w_(){te.getLuminanceCoefficients(Vl);let i=Vl.x.toFixed(4),t=Vl.y.toFixed(4),e=Vl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function T_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(wa).join(`
`)}function A_(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function E_(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function wa(i){return i!==""}function cd(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function hd(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var C_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Yh(i){return i.replace(C_,P_)}var R_=new Map;function P_(i,t){let e=qt[t];if(e===void 0){let n=R_.get(t);if(n!==void 0)e=qt[n],Ut('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">")}return Yh(e)}var I_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ud(i){return i.replace(I_,L_)}function L_(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function fd(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var D_={[ws]:"SHADOWMAP_TYPE_PCF",[mr]:"SHADOWMAP_TYPE_VSM"};function N_(i){return D_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var U_={[qi]:"ENVMAP_TYPE_CUBE",[Ts]:"ENVMAP_TYPE_CUBE",[pa]:"ENVMAP_TYPE_CUBE_UV"};function F_(i){return i.envMap===!1?"ENVMAP_TYPE_CUBE":U_[i.envMapMode]||"ENVMAP_TYPE_CUBE"}var k_={[Ts]:"ENVMAP_MODE_REFRACTION"};function O_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":k_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var B_={[Ko]:"ENVMAP_BLENDING_MULTIPLY",[Ef]:"ENVMAP_BLENDING_MIX",[Cf]:"ENVMAP_BLENDING_ADD"};function z_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":B_[i.combine]||"ENVMAP_BLENDING_NONE"}function V_(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function H_(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=N_(e),c=F_(e),f=O_(e),u=z_(e),h=V_(e),d=T_(e),p=A_(r),_=s.createProgram(),m,g,w=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(wa).join(`
`),m.length>0&&(m+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(wa).join(`
`),g.length>0&&(g+=`
`)):(m=[fd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(wa).join(`
`),g=[fd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+f:"",e.envMap?"#define "+u:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Vn?"#define TONE_MAPPING":"",e.toneMapping!==Vn?qt.tonemapping_pars_fragment:"",e.toneMapping!==Vn?S_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",qt.colorspace_pars_fragment,b_("linearToOutputTexel",e.outputColorSpace),w_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(wa).join(`
`)),a=Yh(a),a=cd(a,e),a=hd(a,e),o=Yh(o),o=cd(o,e),o=hd(o,e),a=ud(a),o=ud(o),e.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,g=["#define varying in",e.glslVersion===Ah?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ah?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let C=w+m+a,b=w+g+o,R=ad(s,s.VERTEX_SHADER,C),T=ad(s,s.FRAGMENT_SHADER,b);s.attachShader(_,R),s.attachShader(_,T),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function M(E){if(i.debug.checkShaderErrors){let I=s.getProgramInfoLog(_)||"",L=s.getShaderInfoLog(R)||"",z=s.getShaderInfoLog(T)||"",D=I.trim(),G=L.trim(),O=z.trim(),X=!0,Q=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(X=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,R,T);else{let at=ld(s,R,"vertex"),xt=ld(s,T,"fragment");Ot("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+D+`
`+at+`
`+xt)}else D!==""?Ut("WebGLProgram: Program Info Log:",D):(G===""||O==="")&&(Q=!1);Q&&(E.diagnostics={runnable:X,programLog:D,vertexShader:{log:G,prefix:m},fragmentShader:{log:O,prefix:g}})}s.deleteShader(R),s.deleteShader(T),x=new yr(s,_),y=E_(s,_)}let x;this.getUniforms=function(){return x===void 0&&M(this),x};let y;this.getAttributes=function(){return y===void 0&&M(this),y};let A=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=s.getProgramParameter(_,x_)),A},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=__++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=R,this.fragmentShader=T,this}var G_=0,Zh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Jh(t),e.set(t,n)),n}},Jh=class{constructor(t){this.id=G_++,this.code=t,this.usedTimes=0}};function W_(i){return i===Ji||i===ya||i===ba}function $_(i,t,e,n,s,r){let a=new sr,o=new Zh,l=new Set,c=[],f=new Map,u=n.logarithmicDepthBuffer,h=n.precision,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(x){return l.add(x),x===0?"uv":`uv${x}`}function _(x,y,A,E,I,L){let z=E.fog,D=I.geometry,G=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?E.environment:null,O=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,X=t.get(x.envMap||G,O),Q=X&&X.mapping===pa?X.image.height:null,at=d[x.type];x.precision!==null&&(h=n.getMaxPrecision(x.precision),h!==x.precision&&Ut("WebGLProgram.getParameters:",x.precision,"not supported, using",h,"instead."));let xt=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,Mt=xt!==void 0?xt.length:0,Xt=0;D.morphAttributes.position!==void 0&&(Xt=1),D.morphAttributes.normal!==void 0&&(Xt=2),D.morphAttributes.color!==void 0&&(Xt=3);let _e,se,K,ot;if(at){let At=ri[at];_e=At.vertexShader,se=At.fragmentShader}else{_e=x.vertexShader,se=x.fragmentShader;let At=o.getVertexShaderStage(x),Te=o.getFragmentShaderStage(x);o.update(x,At,Te),K=At.id,ot=Te.id}let it=i.getRenderTarget(),zt=i.state.buffers.depth.getReversed(),Gt=I.isInstancedMesh===!0,Ft=I.isBatchedMesh===!0,Ce=!!x.map,Qt=!!x.matcap,ce=!!X,re=!!x.aoMap,ne=!!x.lightMap,De=!!x.bumpMap&&x.wireframe===!1,ke=!!x.normalMap,Ge=!!x.displacementMap,Ye=!!x.emissiveMap,we=!!x.metalnessMap,Ne=!!x.roughnessMap,F=x.anisotropy>0,fn=x.clearcoat>0,oe=x.dispersion>0,P=x.iridescence>0,v=x.sheen>0,B=x.transmission>0,W=F&&!!x.anisotropyMap,q=fn&&!!x.clearcoatMap,st=fn&&!!x.clearcoatNormalMap,lt=fn&&!!x.clearcoatRoughnessMap,Y=P&&!!x.iridescenceMap,J=P&&!!x.iridescenceThicknessMap,ht=v&&!!x.sheenColorMap,Pt=v&&!!x.sheenRoughnessMap,dt=!!x.specularMap,ut=!!x.specularColorMap,Dt=!!x.specularIntensityMap,kt=B&&!!x.transmissionMap,Wt=B&&!!x.thicknessMap,U=!!x.gradientMap,rt=!!x.alphaMap,Z=x.alphaTest>0,ft=!!x.alphaHash,_t=!!x.extensions,tt=Vn;x.toneMapped&&(it===null||it.isXRRenderTarget===!0)&&(tt=i.toneMapping);let Ct={shaderID:at,shaderType:x.type,shaderName:x.name,vertexShader:_e,fragmentShader:se,defines:x.defines,customVertexShaderID:K,customFragmentShaderID:ot,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:h,batching:Ft,batchingColor:Ft&&I._colorsTexture!==null,instancing:Gt,instancingColor:Gt&&I.instanceColor!==null,instancingMorph:Gt&&I.morphTexture!==null,outputColorSpace:it===null?i.outputColorSpace:it.isXRRenderTarget===!0?it.texture.colorSpace:te.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Ce,matcap:Qt,envMap:ce,envMapMode:ce&&X.mapping,envMapCubeUVHeight:Q,aoMap:re,lightMap:ne,bumpMap:De,normalMap:ke,displacementMap:Ge,emissiveMap:Ye,normalMapObjectSpace:ke&&x.normalMapType===If,normalMapTangentSpace:ke&&x.normalMapType===kl,packedNormalMap:ke&&x.normalMapType===kl&&W_(x.normalMap.format),metalnessMap:we,roughnessMap:Ne,anisotropy:F,anisotropyMap:W,clearcoat:fn,clearcoatMap:q,clearcoatNormalMap:st,clearcoatRoughnessMap:lt,dispersion:oe,iridescence:P,iridescenceMap:Y,iridescenceThicknessMap:J,sheen:v,sheenColorMap:ht,sheenRoughnessMap:Pt,specularMap:dt,specularColorMap:ut,specularIntensityMap:Dt,transmission:B,transmissionMap:kt,thicknessMap:Wt,gradientMap:U,opaque:x.transparent===!1&&x.blending===gs&&x.alphaToCoverage===!1,alphaMap:rt,alphaTest:Z,alphaHash:ft,combine:x.combine,mapUv:Ce&&p(x.map.channel),aoMapUv:re&&p(x.aoMap.channel),lightMapUv:ne&&p(x.lightMap.channel),bumpMapUv:De&&p(x.bumpMap.channel),normalMapUv:ke&&p(x.normalMap.channel),displacementMapUv:Ge&&p(x.displacementMap.channel),emissiveMapUv:Ye&&p(x.emissiveMap.channel),metalnessMapUv:we&&p(x.metalnessMap.channel),roughnessMapUv:Ne&&p(x.roughnessMap.channel),anisotropyMapUv:W&&p(x.anisotropyMap.channel),clearcoatMapUv:q&&p(x.clearcoatMap.channel),clearcoatNormalMapUv:st&&p(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:lt&&p(x.clearcoatRoughnessMap.channel),iridescenceMapUv:Y&&p(x.iridescenceMap.channel),iridescenceThicknessMapUv:J&&p(x.iridescenceThicknessMap.channel),sheenColorMapUv:ht&&p(x.sheenColorMap.channel),sheenRoughnessMapUv:Pt&&p(x.sheenRoughnessMap.channel),specularMapUv:dt&&p(x.specularMap.channel),specularColorMapUv:ut&&p(x.specularColorMap.channel),specularIntensityMapUv:Dt&&p(x.specularIntensityMap.channel),transmissionMapUv:kt&&p(x.transmissionMap.channel),thicknessMapUv:Wt&&p(x.thicknessMap.channel),alphaMapUv:rt&&p(x.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(ke||F),vertexNormals:!!D.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!D.attributes.uv&&(Ce||rt),fog:!!z,useFog:x.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||D.attributes.normal===void 0&&ke===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:zt,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:Mt,morphTextureStride:Xt,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numLightProbeGrids:L.length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&A.length>0,shadowMapType:i.shadowMap.type,toneMapping:tt,decodeVideoTexture:Ce&&x.map.isVideoTexture===!0&&te.getTransfer(x.map.colorSpace)===ae,decodeVideoTextureEmissive:Ye&&x.emissiveMap.isVideoTexture===!0&&te.getTransfer(x.emissiveMap.colorSpace)===ae,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===ei,flipSided:x.side===on,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:_t&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(_t&&x.extensions.multiDraw===!0||Ft)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Ct.vertexUv1s=l.has(1),Ct.vertexUv2s=l.has(2),Ct.vertexUv3s=l.has(3),l.clear(),Ct}function m(x){let y=[];if(x.shaderID?y.push(x.shaderID):(y.push(x.customVertexShaderID),y.push(x.customFragmentShaderID)),x.defines!==void 0)for(let A in x.defines)y.push(A),y.push(x.defines[A]);return x.isRawShaderMaterial===!1&&(g(y,x),w(y,x),y.push(i.outputColorSpace)),y.push(x.customProgramCacheKey),y.join()}function g(x,y){x.push(y.precision),x.push(y.outputColorSpace),x.push(y.envMapMode),x.push(y.envMapCubeUVHeight),x.push(y.mapUv),x.push(y.alphaMapUv),x.push(y.lightMapUv),x.push(y.aoMapUv),x.push(y.bumpMapUv),x.push(y.normalMapUv),x.push(y.displacementMapUv),x.push(y.emissiveMapUv),x.push(y.metalnessMapUv),x.push(y.roughnessMapUv),x.push(y.anisotropyMapUv),x.push(y.clearcoatMapUv),x.push(y.clearcoatNormalMapUv),x.push(y.clearcoatRoughnessMapUv),x.push(y.iridescenceMapUv),x.push(y.iridescenceThicknessMapUv),x.push(y.sheenColorMapUv),x.push(y.sheenRoughnessMapUv),x.push(y.specularMapUv),x.push(y.specularColorMapUv),x.push(y.specularIntensityMapUv),x.push(y.transmissionMapUv),x.push(y.thicknessMapUv),x.push(y.combine),x.push(y.fogExp2),x.push(y.sizeAttenuation),x.push(y.morphTargetsCount),x.push(y.morphAttributeCount),x.push(y.numDirLights),x.push(y.numPointLights),x.push(y.numSpotLights),x.push(y.numSpotLightMaps),x.push(y.numHemiLights),x.push(y.numRectAreaLights),x.push(y.numDirLightShadows),x.push(y.numPointLightShadows),x.push(y.numSpotLightShadows),x.push(y.numSpotLightShadowsWithMaps),x.push(y.numLightProbes),x.push(y.shadowMapType),x.push(y.toneMapping),x.push(y.numClippingPlanes),x.push(y.numClipIntersection),x.push(y.depthPacking)}function w(x,y){a.disableAll(),y.instancing&&a.enable(0),y.instancingColor&&a.enable(1),y.instancingMorph&&a.enable(2),y.matcap&&a.enable(3),y.envMap&&a.enable(4),y.normalMapObjectSpace&&a.enable(5),y.normalMapTangentSpace&&a.enable(6),y.clearcoat&&a.enable(7),y.iridescence&&a.enable(8),y.alphaTest&&a.enable(9),y.vertexColors&&a.enable(10),y.vertexAlphas&&a.enable(11),y.vertexUv1s&&a.enable(12),y.vertexUv2s&&a.enable(13),y.vertexUv3s&&a.enable(14),y.vertexTangents&&a.enable(15),y.anisotropy&&a.enable(16),y.alphaHash&&a.enable(17),y.batching&&a.enable(18),y.dispersion&&a.enable(19),y.batchingColor&&a.enable(20),y.gradientMap&&a.enable(21),y.packedNormalMap&&a.enable(22),y.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),y.numLightProbeGrids>0&&a.enable(22),y.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function C(x){let y=d[x.type],A;if(y){let E=ri[y];A=qf.clone(E.uniforms)}else A=x.uniforms;return A}function b(x,y){let A=f.get(y);return A!==void 0?++A.usedTimes:(A=new H_(i,y,x,s),c.push(A),f.set(y,A)),A}function R(x){if(--x.usedTimes===0){let y=c.indexOf(x);c[y]=c[c.length-1],c.pop(),f.delete(x.cacheKey),x.destroy()}}function T(x){o.remove(x)}function M(){o.dispose()}return{getParameters:_,getProgramCacheKey:m,getUniforms:C,acquireProgram:b,releaseProgram:R,releaseShaderCache:T,programs:c,dispose:M}}function X_(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function q_(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function dd(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function pd(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(h){let d=0;return h.isInstancedMesh&&(d+=2),h.isSkinnedMesh&&(d+=1),d}function o(h,d,p,_,m,g){let w=i[t];return w===void 0?(w={id:h.id,object:h,geometry:d,material:p,materialVariant:a(h),groupOrder:_,renderOrder:h.renderOrder,z:m,group:g},i[t]=w):(w.id=h.id,w.object=h,w.geometry=d,w.material=p,w.materialVariant=a(h),w.groupOrder=_,w.renderOrder=h.renderOrder,w.z=m,w.group=g),t++,w}function l(h,d,p,_,m,g){let w=o(h,d,p,_,m,g);p.transmission>0?n.push(w):p.transparent===!0?s.push(w):e.push(w)}function c(h,d,p,_,m,g){let w=o(h,d,p,_,m,g);p.transmission>0?n.unshift(w):p.transparent===!0?s.unshift(w):e.unshift(w)}function f(h,d,p){e.length>1&&e.sort(h||q_),n.length>1&&n.sort(d||dd),s.length>1&&s.sort(d||dd),p&&(e.reverse(),n.reverse(),s.reverse())}function u(){for(let h=t,d=i.length;h<d;h++){let p=i[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:f}}function Y_(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new pd,i.set(n,[a])):s>=r.length?(a=new pd,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Z_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new N,color:new Ht};break;case"SpotLight":e={position:new N,direction:new N,color:new Ht,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new N,color:new Ht,distance:0,decay:0};break;case"HemisphereLight":e={direction:new N,skyColor:new Ht,groundColor:new Ht};break;case"RectAreaLight":e={color:new Ht,position:new N,halfWidth:new N,halfHeight:new N};break}return i[t.id]=e,e}}}function J_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var K_=0;function j_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Q_(i){let t=new Z_,e=J_(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new N);let s=new N,r=new ge,a=new ge;function o(c){let f=0,u=0,h=0;for(let y=0;y<9;y++)n.probe[y].set(0,0,0);let d=0,p=0,_=0,m=0,g=0,w=0,C=0,b=0,R=0,T=0,M=0;c.sort(j_);for(let y=0,A=c.length;y<A;y++){let E=c[y],I=E.color,L=E.intensity,z=E.distance,D=null;if(E.shadow&&E.shadow.map&&(E.shadow.map.texture.format===Ji?D=E.shadow.map.texture:D=E.shadow.map.depthTexture||E.shadow.map.texture),E.isAmbientLight)f+=I.r*L,u+=I.g*L,h+=I.b*L;else if(E.isLightProbe){for(let G=0;G<9;G++)n.probe[G].addScaledVector(E.sh.coefficients[G],L);M++}else if(E.isDirectionalLight){let G=t.get(E);if(G.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let O=E.shadow,X=e.get(E);X.shadowIntensity=O.intensity,X.shadowBias=O.bias,X.shadowNormalBias=O.normalBias,X.shadowRadius=O.radius,X.shadowMapSize=O.mapSize,n.directionalShadow[d]=X,n.directionalShadowMap[d]=D,n.directionalShadowMatrix[d]=E.shadow.matrix,w++}n.directional[d]=G,d++}else if(E.isSpotLight){let G=t.get(E);G.position.setFromMatrixPosition(E.matrixWorld),G.color.copy(I).multiplyScalar(L),G.distance=z,G.coneCos=Math.cos(E.angle),G.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),G.decay=E.decay,n.spot[_]=G;let O=E.shadow;if(E.map&&(n.spotLightMap[R]=E.map,R++,O.updateMatrices(E),E.castShadow&&T++),n.spotLightMatrix[_]=O.matrix,E.castShadow){let X=e.get(E);X.shadowIntensity=O.intensity,X.shadowBias=O.bias,X.shadowNormalBias=O.normalBias,X.shadowRadius=O.radius,X.shadowMapSize=O.mapSize,n.spotShadow[_]=X,n.spotShadowMap[_]=D,b++}_++}else if(E.isRectAreaLight){let G=t.get(E);G.color.copy(I).multiplyScalar(L),G.halfWidth.set(E.width*.5,0,0),G.halfHeight.set(0,E.height*.5,0),n.rectArea[m]=G,m++}else if(E.isPointLight){let G=t.get(E);if(G.color.copy(E.color).multiplyScalar(E.intensity),G.distance=E.distance,G.decay=E.decay,E.castShadow){let O=E.shadow,X=e.get(E);X.shadowIntensity=O.intensity,X.shadowBias=O.bias,X.shadowNormalBias=O.normalBias,X.shadowRadius=O.radius,X.shadowMapSize=O.mapSize,X.shadowCameraNear=O.camera.near,X.shadowCameraFar=O.camera.far,n.pointShadow[p]=X,n.pointShadowMap[p]=D,n.pointShadowMatrix[p]=E.shadow.matrix,C++}n.point[p]=G,p++}else if(E.isHemisphereLight){let G=t.get(E);G.skyColor.copy(E.color).multiplyScalar(L),G.groundColor.copy(E.groundColor).multiplyScalar(L),n.hemi[g]=G,g++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=pt.LTC_FLOAT_1,n.rectAreaLTC2=pt.LTC_FLOAT_2):(n.rectAreaLTC1=pt.LTC_HALF_1,n.rectAreaLTC2=pt.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=u,n.ambient[2]=h;let x=n.hash;(x.directionalLength!==d||x.pointLength!==p||x.spotLength!==_||x.rectAreaLength!==m||x.hemiLength!==g||x.numDirectionalShadows!==w||x.numPointShadows!==C||x.numSpotShadows!==b||x.numSpotMaps!==R||x.numLightProbes!==M)&&(n.directional.length=d,n.spot.length=_,n.rectArea.length=m,n.point.length=p,n.hemi.length=g,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.pointShadow.length=C,n.pointShadowMap.length=C,n.spotShadow.length=b,n.spotShadowMap.length=b,n.directionalShadowMatrix.length=w,n.pointShadowMatrix.length=C,n.spotLightMatrix.length=b+R-T,n.spotLightMap.length=R,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=M,x.directionalLength=d,x.pointLength=p,x.spotLength=_,x.rectAreaLength=m,x.hemiLength=g,x.numDirectionalShadows=w,x.numPointShadows=C,x.numSpotShadows=b,x.numSpotMaps=R,x.numLightProbes=M,n.version=K_++)}function l(c,f){let u=0,h=0,d=0,p=0,_=0,m=f.matrixWorldInverse;for(let g=0,w=c.length;g<w;g++){let C=c[g];if(C.isDirectionalLight){let b=n.directional[u];b.direction.setFromMatrixPosition(C.matrixWorld),s.setFromMatrixPosition(C.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(m),u++}else if(C.isSpotLight){let b=n.spot[d];b.position.setFromMatrixPosition(C.matrixWorld),b.position.applyMatrix4(m),b.direction.setFromMatrixPosition(C.matrixWorld),s.setFromMatrixPosition(C.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(m),d++}else if(C.isRectAreaLight){let b=n.rectArea[p];b.position.setFromMatrixPosition(C.matrixWorld),b.position.applyMatrix4(m),a.identity(),r.copy(C.matrixWorld),r.premultiply(m),a.extractRotation(r),b.halfWidth.set(C.width*.5,0,0),b.halfHeight.set(0,C.height*.5,0),b.halfWidth.applyMatrix4(a),b.halfHeight.applyMatrix4(a),p++}else if(C.isPointLight){let b=n.point[h];b.position.setFromMatrixPosition(C.matrixWorld),b.position.applyMatrix4(m),h++}else if(C.isHemisphereLight){let b=n.hemi[_];b.direction.setFromMatrixPosition(C.matrixWorld),b.direction.transformDirection(m),_++}}}return{setup:o,setupView:l,state:n}}function md(i){let t=new Q_(i),e=[],n=[],s=[];function r(h){u.camera=h,e.length=0,n.length=0,s.length=0}function a(h){e.push(h)}function o(h){n.push(h)}function l(h){s.push(h)}function c(){t.setup(e)}function f(h){t.setupView(e,h)}let u={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:c,setupLightsView:f,pushLight:a,pushShadow:o,pushLightProbeGrid:l}}function tv(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new md(i),t.set(s,[o])):r>=a.length?(o=new md(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var ev=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,nv=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,iv=[new N(1,0,0),new N(-1,0,0),new N(0,1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1)],sv=[new N(0,-1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1),new N(0,-1,0),new N(0,-1,0)],gd=new ge,Sa=new N,Gh=new N;function rv(i,t,e){let n=new or,s=new bt,r=new bt,a=new ye,o=new Fo,l=new ko,c={},f=e.maxTextureSize,u={[gi]:on,[on]:gi,[ei]:ei},h=new wn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new bt},radius:{value:4}},vertexShader:ev,fragmentShader:nv}),d=h.clone();d.defines.HORIZONTAL_PASS=1;let p=new Be;p.setAttribute("position",new Oe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new xe(p,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ws;let g=this.type;this.render=function(T,M,x){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;this.type===lf&&(Ut("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=ws);let y=i.getRenderTarget(),A=i.getActiveCubeFace(),E=i.getActiveMipmapLevel(),I=i.state;I.setBlending(ni),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let L=g!==this.type;L&&M.traverse(function(z){z.material&&(Array.isArray(z.material)?z.material.forEach(D=>D.needsUpdate=!0):z.material.needsUpdate=!0)});for(let z=0,D=T.length;z<D;z++){let G=T[z],O=G.shadow;if(O===void 0){Ut("WebGLShadowMap:",G,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;s.copy(O.mapSize);let X=O.getFrameExtents();s.multiply(X),r.copy(O.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/X.x),s.x=r.x*X.x,O.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/X.y),s.y=r.y*X.y,O.mapSize.y=r.y));let Q=i.state.buffers.depth.getReversed();if(O.camera._reversedDepth=Q,O.map===null||L===!0){if(O.map!==null&&(O.map.depthTexture!==null&&(O.map.depthTexture.dispose(),O.map.depthTexture=null),O.map.dispose()),this.type===mr){if(G.isPointLight){Ut("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}O.map=new Mn(s.x,s.y,{format:Ji,type:ii,minFilter:Ze,magFilter:Ze,generateMipmaps:!1}),O.map.texture.name=G.name+".shadowMap",O.map.depthTexture=new yi(s.x,s.y,Gn),O.map.depthTexture.name=G.name+".shadowMapDepth",O.map.depthTexture.format=jn,O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=Xe,O.map.depthTexture.magFilter=Xe}else G.isPointLight?(O.map=new Gl(s.x),O.map.depthTexture=new Co(s.x,Hn)):(O.map=new Mn(s.x,s.y),O.map.depthTexture=new yi(s.x,s.y,Hn)),O.map.depthTexture.name=G.name+".shadowMap",O.map.depthTexture.format=jn,this.type===ws?(O.map.depthTexture.compareFunction=Q?Bl:Ol,O.map.depthTexture.minFilter=Ze,O.map.depthTexture.magFilter=Ze):(O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=Xe,O.map.depthTexture.magFilter=Xe);O.camera.updateProjectionMatrix()}let at=O.map.isWebGLCubeRenderTarget?6:1;for(let xt=0;xt<at;xt++){if(O.map.isWebGLCubeRenderTarget)i.setRenderTarget(O.map,xt),i.clear();else{xt===0&&(i.setRenderTarget(O.map),i.clear());let Mt=O.getViewport(xt);a.set(r.x*Mt.x,r.y*Mt.y,r.x*Mt.z,r.y*Mt.w),I.viewport(a)}if(G.isPointLight){let Mt=O.camera,Xt=O.matrix,_e=G.distance||Mt.far;_e!==Mt.far&&(Mt.far=_e,Mt.updateProjectionMatrix()),Sa.setFromMatrixPosition(G.matrixWorld),Mt.position.copy(Sa),Gh.copy(Mt.position),Gh.add(iv[xt]),Mt.up.copy(sv[xt]),Mt.lookAt(Gh),Mt.updateMatrixWorld(),Xt.makeTranslation(-Sa.x,-Sa.y,-Sa.z),gd.multiplyMatrices(Mt.projectionMatrix,Mt.matrixWorldInverse),O._frustum.setFromProjectionMatrix(gd,Mt.coordinateSystem,Mt.reversedDepth)}else O.updateMatrices(G);n=O.getFrustum(),b(M,x,O.camera,G,this.type)}O.isPointLightShadow!==!0&&this.type===mr&&w(O,x),O.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(y,A,E)};function w(T,M){let x=t.update(_);h.defines.VSM_SAMPLES!==T.blurSamples&&(h.defines.VSM_SAMPLES=T.blurSamples,d.defines.VSM_SAMPLES=T.blurSamples,h.needsUpdate=!0,d.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Mn(s.x,s.y,{format:Ji,type:ii})),h.uniforms.shadow_pass.value=T.map.depthTexture,h.uniforms.resolution.value=T.mapSize,h.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(M,null,x,h,_,null),d.uniforms.shadow_pass.value=T.mapPass.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(M,null,x,d,_,null)}function C(T,M,x,y){let A=null,E=x.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(E!==void 0)A=E;else if(A=x.isPointLight===!0?l:o,i.localClippingEnabled&&M.clipShadows===!0&&Array.isArray(M.clippingPlanes)&&M.clippingPlanes.length!==0||M.displacementMap&&M.displacementScale!==0||M.alphaMap&&M.alphaTest>0||M.map&&M.alphaTest>0||M.alphaToCoverage===!0){let I=A.uuid,L=M.uuid,z=c[I];z===void 0&&(z={},c[I]=z);let D=z[L];D===void 0&&(D=A.clone(),z[L]=D,M.addEventListener("dispose",R)),A=D}if(A.visible=M.visible,A.wireframe=M.wireframe,y===mr?A.side=M.shadowSide!==null?M.shadowSide:M.side:A.side=M.shadowSide!==null?M.shadowSide:u[M.side],A.alphaMap=M.alphaMap,A.alphaTest=M.alphaToCoverage===!0?.5:M.alphaTest,A.map=M.map,A.clipShadows=M.clipShadows,A.clippingPlanes=M.clippingPlanes,A.clipIntersection=M.clipIntersection,A.displacementMap=M.displacementMap,A.displacementScale=M.displacementScale,A.displacementBias=M.displacementBias,A.wireframeLinewidth=M.wireframeLinewidth,A.linewidth=M.linewidth,x.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let I=i.properties.get(A);I.light=x}return A}function b(T,M,x,y,A){if(T.visible===!1)return;if(T.layers.test(M.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&A===mr)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(x.matrixWorldInverse,T.matrixWorld);let L=t.update(T),z=T.material;if(Array.isArray(z)){let D=L.groups;for(let G=0,O=D.length;G<O;G++){let X=D[G],Q=z[X.materialIndex];if(Q&&Q.visible){let at=C(T,Q,y,A);T.onBeforeShadow(i,T,M,x,L,at,X),i.renderBufferDirect(x,null,L,at,T,X),T.onAfterShadow(i,T,M,x,L,at,X)}}}else if(z.visible){let D=C(T,z,y,A);T.onBeforeShadow(i,T,M,x,L,D,null),i.renderBufferDirect(x,null,L,D,T,null),T.onAfterShadow(i,T,M,x,L,D,null)}}let I=T.children;for(let L=0,z=I.length;L<z;L++)b(I[L],M,x,y,A)}function R(T){T.target.removeEventListener("dispose",R);for(let x in c){let y=c[x],A=T.target.uuid;A in y&&(y[A].dispose(),delete y[A])}}}function av(i,t){function e(){let U=!1,rt=new ye,Z=null,ft=new ye(0,0,0,0);return{setMask:function(_t){Z!==_t&&!U&&(i.colorMask(_t,_t,_t,_t),Z=_t)},setLocked:function(_t){U=_t},setClear:function(_t,tt,Ct,At,Te){Te===!0&&(_t*=At,tt*=At,Ct*=At),rt.set(_t,tt,Ct,At),ft.equals(rt)===!1&&(i.clearColor(_t,tt,Ct,At),ft.copy(rt))},reset:function(){U=!1,Z=null,ft.set(-1,0,0,0)}}}function n(){let U=!1,rt=!1,Z=null,ft=null,_t=null;return{setReversed:function(tt){if(rt!==tt){let Ct=t.get("EXT_clip_control");tt?Ct.clipControlEXT(Ct.LOWER_LEFT_EXT,Ct.ZERO_TO_ONE_EXT):Ct.clipControlEXT(Ct.LOWER_LEFT_EXT,Ct.NEGATIVE_ONE_TO_ONE_EXT),rt=tt;let At=_t;_t=null,this.setClear(At)}},getReversed:function(){return rt},setTest:function(tt){tt?it(i.DEPTH_TEST):zt(i.DEPTH_TEST)},setMask:function(tt){Z!==tt&&!U&&(i.depthMask(tt),Z=tt)},setFunc:function(tt){if(rt&&(tt=Vf[tt]),ft!==tt){switch(tt){case fo:i.depthFunc(i.NEVER);break;case po:i.depthFunc(i.ALWAYS);break;case mo:i.depthFunc(i.LESS);break;case xs:i.depthFunc(i.LEQUAL);break;case go:i.depthFunc(i.EQUAL);break;case xo:i.depthFunc(i.GEQUAL);break;case _o:i.depthFunc(i.GREATER);break;case vo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ft=tt}},setLocked:function(tt){U=tt},setClear:function(tt){_t!==tt&&(_t=tt,rt&&(tt=1-tt),i.clearDepth(tt))},reset:function(){U=!1,Z=null,ft=null,_t=null,rt=!1}}}function s(){let U=!1,rt=null,Z=null,ft=null,_t=null,tt=null,Ct=null,At=null,Te=null;return{setTest:function(pe){U||(pe?it(i.STENCIL_TEST):zt(i.STENCIL_TEST))},setMask:function(pe){rt!==pe&&!U&&(i.stencilMask(pe),rt=pe)},setFunc:function(pe,$n,Xn){(Z!==pe||ft!==$n||_t!==Xn)&&(i.stencilFunc(pe,$n,Xn),Z=pe,ft=$n,_t=Xn)},setOp:function(pe,$n,Xn){(tt!==pe||Ct!==$n||At!==Xn)&&(i.stencilOp(pe,$n,Xn),tt=pe,Ct=$n,At=Xn)},setLocked:function(pe){U=pe},setClear:function(pe){Te!==pe&&(i.clearStencil(pe),Te=pe)},reset:function(){U=!1,rt=null,Z=null,ft=null,_t=null,tt=null,Ct=null,At=null,Te=null}}}let r=new e,a=new n,o=new s,l=new WeakMap,c=new WeakMap,f={},u={},h={},d=new WeakMap,p=[],_=null,m=!1,g=null,w=null,C=null,b=null,R=null,T=null,M=null,x=new Ht(0,0,0),y=0,A=!1,E=null,I=null,L=null,z=null,D=null,G=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,X=0,Q=i.getParameter(i.VERSION);Q.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(Q)[1]),O=X>=1):Q.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(Q)[1]),O=X>=2);let at=null,xt={},Mt=i.getParameter(i.SCISSOR_BOX),Xt=i.getParameter(i.VIEWPORT),_e=new ye().fromArray(Mt),se=new ye().fromArray(Xt);function K(U,rt,Z,ft){let _t=new Uint8Array(4),tt=i.createTexture();i.bindTexture(U,tt),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ct=0;Ct<Z;Ct++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(rt,0,i.RGBA,1,1,ft,0,i.RGBA,i.UNSIGNED_BYTE,_t):i.texImage2D(rt+Ct,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,_t);return tt}let ot={};ot[i.TEXTURE_2D]=K(i.TEXTURE_2D,i.TEXTURE_2D,1),ot[i.TEXTURE_CUBE_MAP]=K(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ot[i.TEXTURE_2D_ARRAY]=K(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ot[i.TEXTURE_3D]=K(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),it(i.DEPTH_TEST),a.setFunc(xs),De(!1),ke(oh),it(i.CULL_FACE),re(ni);function it(U){f[U]!==!0&&(i.enable(U),f[U]=!0)}function zt(U){f[U]!==!1&&(i.disable(U),f[U]=!1)}function Gt(U,rt){return h[U]!==rt?(i.bindFramebuffer(U,rt),h[U]=rt,U===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=rt),U===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=rt),!0):!1}function Ft(U,rt){let Z=p,ft=!1;if(U){Z=d.get(rt),Z===void 0&&(Z=[],d.set(rt,Z));let _t=U.textures;if(Z.length!==_t.length||Z[0]!==i.COLOR_ATTACHMENT0){for(let tt=0,Ct=_t.length;tt<Ct;tt++)Z[tt]=i.COLOR_ATTACHMENT0+tt;Z.length=_t.length,ft=!0}}else Z[0]!==i.BACK&&(Z[0]=i.BACK,ft=!0);ft&&i.drawBuffers(Z)}function Ce(U){return _!==U?(i.useProgram(U),_=U,!0):!1}let Qt={[zi]:i.FUNC_ADD,[hf]:i.FUNC_SUBTRACT,[uf]:i.FUNC_REVERSE_SUBTRACT};Qt[ff]=i.MIN,Qt[df]=i.MAX;let ce={[pf]:i.ZERO,[mf]:i.ONE,[gf]:i.SRC_COLOR,[ho]:i.SRC_ALPHA,[Mf]:i.SRC_ALPHA_SATURATE,[yf]:i.DST_COLOR,[_f]:i.DST_ALPHA,[xf]:i.ONE_MINUS_SRC_COLOR,[uo]:i.ONE_MINUS_SRC_ALPHA,[bf]:i.ONE_MINUS_DST_COLOR,[vf]:i.ONE_MINUS_DST_ALPHA,[Sf]:i.CONSTANT_COLOR,[wf]:i.ONE_MINUS_CONSTANT_COLOR,[Tf]:i.CONSTANT_ALPHA,[Af]:i.ONE_MINUS_CONSTANT_ALPHA};function re(U,rt,Z,ft,_t,tt,Ct,At,Te,pe){if(U===ni){m===!0&&(zt(i.BLEND),m=!1);return}if(m===!1&&(it(i.BLEND),m=!0),U!==cf){if(U!==g||pe!==A){if((w!==zi||R!==zi)&&(i.blendEquation(i.FUNC_ADD),w=zi,R=zi),pe)switch(U){case gs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case lh:i.blendFunc(i.ONE,i.ONE);break;case ch:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case hh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ot("WebGLState: Invalid blending: ",U);break}else switch(U){case gs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case lh:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case ch:Ot("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case hh:Ot("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ot("WebGLState: Invalid blending: ",U);break}C=null,b=null,T=null,M=null,x.set(0,0,0),y=0,g=U,A=pe}return}_t=_t||rt,tt=tt||Z,Ct=Ct||ft,(rt!==w||_t!==R)&&(i.blendEquationSeparate(Qt[rt],Qt[_t]),w=rt,R=_t),(Z!==C||ft!==b||tt!==T||Ct!==M)&&(i.blendFuncSeparate(ce[Z],ce[ft],ce[tt],ce[Ct]),C=Z,b=ft,T=tt,M=Ct),(At.equals(x)===!1||Te!==y)&&(i.blendColor(At.r,At.g,At.b,Te),x.copy(At),y=Te),g=U,A=!1}function ne(U,rt){U.side===ei?zt(i.CULL_FACE):it(i.CULL_FACE);let Z=U.side===on;rt&&(Z=!Z),De(Z),U.blending===gs&&U.transparent===!1?re(ni):re(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),r.setMask(U.colorWrite);let ft=U.stencilWrite;o.setTest(ft),ft&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Ye(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?it(i.SAMPLE_ALPHA_TO_COVERAGE):zt(i.SAMPLE_ALPHA_TO_COVERAGE)}function De(U){E!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),E=U)}function ke(U){U!==af?(it(i.CULL_FACE),U!==I&&(U===oh?i.cullFace(i.BACK):U===of?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):zt(i.CULL_FACE),I=U}function Ge(U){U!==L&&(O&&i.lineWidth(U),L=U)}function Ye(U,rt,Z){U?(it(i.POLYGON_OFFSET_FILL),(z!==rt||D!==Z)&&(z=rt,D=Z,a.getReversed()&&(rt=-rt),i.polygonOffset(rt,Z))):zt(i.POLYGON_OFFSET_FILL)}function we(U){U?it(i.SCISSOR_TEST):zt(i.SCISSOR_TEST)}function Ne(U){U===void 0&&(U=i.TEXTURE0+G-1),at!==U&&(i.activeTexture(U),at=U)}function F(U,rt,Z){Z===void 0&&(at===null?Z=i.TEXTURE0+G-1:Z=at);let ft=xt[Z];ft===void 0&&(ft={type:void 0,texture:void 0},xt[Z]=ft),(ft.type!==U||ft.texture!==rt)&&(at!==Z&&(i.activeTexture(Z),at=Z),i.bindTexture(U,rt||ot[U]),ft.type=U,ft.texture=rt)}function fn(){let U=xt[at];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function oe(){try{i.compressedTexImage2D(...arguments)}catch(U){Ot("WebGLState:",U)}}function P(){try{i.compressedTexImage3D(...arguments)}catch(U){Ot("WebGLState:",U)}}function v(){try{i.texSubImage2D(...arguments)}catch(U){Ot("WebGLState:",U)}}function B(){try{i.texSubImage3D(...arguments)}catch(U){Ot("WebGLState:",U)}}function W(){try{i.compressedTexSubImage2D(...arguments)}catch(U){Ot("WebGLState:",U)}}function q(){try{i.compressedTexSubImage3D(...arguments)}catch(U){Ot("WebGLState:",U)}}function st(){try{i.texStorage2D(...arguments)}catch(U){Ot("WebGLState:",U)}}function lt(){try{i.texStorage3D(...arguments)}catch(U){Ot("WebGLState:",U)}}function Y(){try{i.texImage2D(...arguments)}catch(U){Ot("WebGLState:",U)}}function J(){try{i.texImage3D(...arguments)}catch(U){Ot("WebGLState:",U)}}function ht(U){return u[U]!==void 0?u[U]:i.getParameter(U)}function Pt(U,rt){u[U]!==rt&&(i.pixelStorei(U,rt),u[U]=rt)}function dt(U){_e.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),_e.copy(U))}function ut(U){se.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),se.copy(U))}function Dt(U,rt){let Z=c.get(rt);Z===void 0&&(Z=new WeakMap,c.set(rt,Z));let ft=Z.get(U);ft===void 0&&(ft=i.getUniformBlockIndex(rt,U.name),Z.set(U,ft))}function kt(U,rt){let ft=c.get(rt).get(U);l.get(rt)!==ft&&(i.uniformBlockBinding(rt,ft,U.__bindingPointIndex),l.set(rt,ft))}function Wt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),f={},u={},at=null,xt={},h={},d=new WeakMap,p=[],_=null,m=!1,g=null,w=null,C=null,b=null,R=null,T=null,M=null,x=new Ht(0,0,0),y=0,A=!1,E=null,I=null,L=null,z=null,D=null,_e.set(0,0,i.canvas.width,i.canvas.height),se.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:it,disable:zt,bindFramebuffer:Gt,drawBuffers:Ft,useProgram:Ce,setBlending:re,setMaterial:ne,setFlipSided:De,setCullFace:ke,setLineWidth:Ge,setPolygonOffset:Ye,setScissorTest:we,activeTexture:Ne,bindTexture:F,unbindTexture:fn,compressedTexImage2D:oe,compressedTexImage3D:P,texImage2D:Y,texImage3D:J,pixelStorei:Pt,getParameter:ht,updateUBOMapping:Dt,uniformBlockBinding:kt,texStorage2D:st,texStorage3D:lt,texSubImage2D:v,texSubImage3D:B,compressedTexSubImage2D:W,compressedTexSubImage3D:q,scissor:dt,viewport:ut,reset:Wt}}function ov(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new bt,f=new WeakMap,u=new Set,h,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(P,v){return p?new OffscreenCanvas(P,v):$r("canvas")}function m(P,v,B){let W=1,q=oe(P);if((q.width>B||q.height>B)&&(W=B/Math.max(q.width,q.height)),W<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let st=Math.floor(W*q.width),lt=Math.floor(W*q.height);h===void 0&&(h=_(st,lt));let Y=v?_(st,lt):h;return Y.width=st,Y.height=lt,Y.getContext("2d").drawImage(P,0,0,st,lt),Ut("WebGLRenderer: Texture has been resized from ("+q.width+"x"+q.height+") to ("+st+"x"+lt+")."),Y}else return"data"in P&&Ut("WebGLRenderer: Image in DataTexture is too big ("+q.width+"x"+q.height+")."),P;return P}function g(P){return P.generateMipmaps}function w(P){i.generateMipmap(P)}function C(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(P,v,B,W,q,st=!1){if(P!==null){if(i[P]!==void 0)return i[P];Ut("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let lt;W&&(lt=t.get("EXT_texture_norm16"),lt||Ut("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Y=v;if(v===i.RED&&(B===i.FLOAT&&(Y=i.R32F),B===i.HALF_FLOAT&&(Y=i.R16F),B===i.UNSIGNED_BYTE&&(Y=i.R8),B===i.UNSIGNED_SHORT&&lt&&(Y=lt.R16_EXT),B===i.SHORT&&lt&&(Y=lt.R16_SNORM_EXT)),v===i.RED_INTEGER&&(B===i.UNSIGNED_BYTE&&(Y=i.R8UI),B===i.UNSIGNED_SHORT&&(Y=i.R16UI),B===i.UNSIGNED_INT&&(Y=i.R32UI),B===i.BYTE&&(Y=i.R8I),B===i.SHORT&&(Y=i.R16I),B===i.INT&&(Y=i.R32I)),v===i.RG&&(B===i.FLOAT&&(Y=i.RG32F),B===i.HALF_FLOAT&&(Y=i.RG16F),B===i.UNSIGNED_BYTE&&(Y=i.RG8),B===i.UNSIGNED_SHORT&&lt&&(Y=lt.RG16_EXT),B===i.SHORT&&lt&&(Y=lt.RG16_SNORM_EXT)),v===i.RG_INTEGER&&(B===i.UNSIGNED_BYTE&&(Y=i.RG8UI),B===i.UNSIGNED_SHORT&&(Y=i.RG16UI),B===i.UNSIGNED_INT&&(Y=i.RG32UI),B===i.BYTE&&(Y=i.RG8I),B===i.SHORT&&(Y=i.RG16I),B===i.INT&&(Y=i.RG32I)),v===i.RGB_INTEGER&&(B===i.UNSIGNED_BYTE&&(Y=i.RGB8UI),B===i.UNSIGNED_SHORT&&(Y=i.RGB16UI),B===i.UNSIGNED_INT&&(Y=i.RGB32UI),B===i.BYTE&&(Y=i.RGB8I),B===i.SHORT&&(Y=i.RGB16I),B===i.INT&&(Y=i.RGB32I)),v===i.RGBA_INTEGER&&(B===i.UNSIGNED_BYTE&&(Y=i.RGBA8UI),B===i.UNSIGNED_SHORT&&(Y=i.RGBA16UI),B===i.UNSIGNED_INT&&(Y=i.RGBA32UI),B===i.BYTE&&(Y=i.RGBA8I),B===i.SHORT&&(Y=i.RGBA16I),B===i.INT&&(Y=i.RGBA32I)),v===i.RGB&&(B===i.UNSIGNED_SHORT&&lt&&(Y=lt.RGB16_EXT),B===i.SHORT&&lt&&(Y=lt.RGB16_SNORM_EXT),B===i.UNSIGNED_INT_5_9_9_9_REV&&(Y=i.RGB9_E5),B===i.UNSIGNED_INT_10F_11F_11F_REV&&(Y=i.R11F_G11F_B10F)),v===i.RGBA){let J=st?Wr:te.getTransfer(q);B===i.FLOAT&&(Y=i.RGBA32F),B===i.HALF_FLOAT&&(Y=i.RGBA16F),B===i.UNSIGNED_BYTE&&(Y=J===ae?i.SRGB8_ALPHA8:i.RGBA8),B===i.UNSIGNED_SHORT&&lt&&(Y=lt.RGBA16_EXT),B===i.SHORT&&lt&&(Y=lt.RGBA16_SNORM_EXT),B===i.UNSIGNED_SHORT_4_4_4_4&&(Y=i.RGBA4),B===i.UNSIGNED_SHORT_5_5_5_1&&(Y=i.RGB5_A1)}return(Y===i.R16F||Y===i.R32F||Y===i.RG16F||Y===i.RG32F||Y===i.RGBA16F||Y===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Y}function R(P,v){let B;return P?v===null||v===Hn||v===xr?B=i.DEPTH24_STENCIL8:v===Gn?B=i.DEPTH32F_STENCIL8:v===gr&&(B=i.DEPTH24_STENCIL8,Ut("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===Hn||v===xr?B=i.DEPTH_COMPONENT24:v===Gn?B=i.DEPTH_COMPONENT32F:v===gr&&(B=i.DEPTH_COMPONENT16),B}function T(P,v){return g(P)===!0||P.isFramebufferTexture&&P.minFilter!==Xe&&P.minFilter!==Ze?Math.log2(Math.max(v.width,v.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?v.mipmaps.length:1}function M(P){let v=P.target;v.removeEventListener("dispose",M),y(v),v.isVideoTexture&&f.delete(v),v.isHTMLTexture&&u.delete(v)}function x(P){let v=P.target;v.removeEventListener("dispose",x),E(v)}function y(P){let v=n.get(P);if(v.__webglInit===void 0)return;let B=P.source,W=d.get(B);if(W){let q=W[v.__cacheKey];q.usedTimes--,q.usedTimes===0&&A(P),Object.keys(W).length===0&&d.delete(B)}n.remove(P)}function A(P){let v=n.get(P);i.deleteTexture(v.__webglTexture);let B=P.source,W=d.get(B);delete W[v.__cacheKey],a.memory.textures--}function E(P){let v=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let W=0;W<6;W++){if(Array.isArray(v.__webglFramebuffer[W]))for(let q=0;q<v.__webglFramebuffer[W].length;q++)i.deleteFramebuffer(v.__webglFramebuffer[W][q]);else i.deleteFramebuffer(v.__webglFramebuffer[W]);v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer[W])}else{if(Array.isArray(v.__webglFramebuffer))for(let W=0;W<v.__webglFramebuffer.length;W++)i.deleteFramebuffer(v.__webglFramebuffer[W]);else i.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&i.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let W=0;W<v.__webglColorRenderbuffer.length;W++)v.__webglColorRenderbuffer[W]&&i.deleteRenderbuffer(v.__webglColorRenderbuffer[W]);v.__webglDepthRenderbuffer&&i.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let B=P.textures;for(let W=0,q=B.length;W<q;W++){let st=n.get(B[W]);st.__webglTexture&&(i.deleteTexture(st.__webglTexture),a.memory.textures--),n.remove(B[W])}n.remove(P)}let I=0;function L(){I=0}function z(){return I}function D(P){I=P}function G(){let P=I;return P>=s.maxTextures&&Ut("WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+s.maxTextures),I+=1,P}function O(P){let v=[];return v.push(P.wrapS),v.push(P.wrapT),v.push(P.wrapR||0),v.push(P.magFilter),v.push(P.minFilter),v.push(P.anisotropy),v.push(P.internalFormat),v.push(P.format),v.push(P.type),v.push(P.generateMipmaps),v.push(P.premultiplyAlpha),v.push(P.flipY),v.push(P.unpackAlignment),v.push(P.colorSpace),v.join()}function X(P,v){let B=n.get(P);if(P.isVideoTexture&&F(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&B.__version!==P.version){let W=P.image;if(W===null)Ut("WebGLRenderer: Texture marked for update but no image data found.");else if(W.complete===!1)Ut("WebGLRenderer: Texture marked for update but image is incomplete");else{zt(B,P,v);return}}else P.isExternalTexture&&(B.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,B.__webglTexture,i.TEXTURE0+v)}function Q(P,v){let B=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&B.__version!==P.version){zt(B,P,v);return}else P.isExternalTexture&&(B.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,B.__webglTexture,i.TEXTURE0+v)}function at(P,v){let B=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&B.__version!==P.version){zt(B,P,v);return}e.bindTexture(i.TEXTURE_3D,B.__webglTexture,i.TEXTURE0+v)}function xt(P,v){let B=n.get(P);if(P.isCubeDepthTexture!==!0&&P.version>0&&B.__version!==P.version){Gt(B,P,v);return}e.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture,i.TEXTURE0+v)}let Mt={[yo]:i.REPEAT,[Kn]:i.CLAMP_TO_EDGE,[bo]:i.MIRRORED_REPEAT},Xt={[Xe]:i.NEAREST,[Rf]:i.NEAREST_MIPMAP_NEAREST,[ma]:i.NEAREST_MIPMAP_LINEAR,[Ze]:i.LINEAR,[tl]:i.LINEAR_MIPMAP_NEAREST,[Yi]:i.LINEAR_MIPMAP_LINEAR},_e={[Lf]:i.NEVER,[kf]:i.ALWAYS,[Df]:i.LESS,[Ol]:i.LEQUAL,[Nf]:i.EQUAL,[Bl]:i.GEQUAL,[Uf]:i.GREATER,[Ff]:i.NOTEQUAL};function se(P,v){if(v.type===Gn&&t.has("OES_texture_float_linear")===!1&&(v.magFilter===Ze||v.magFilter===tl||v.magFilter===ma||v.magFilter===Yi||v.minFilter===Ze||v.minFilter===tl||v.minFilter===ma||v.minFilter===Yi)&&Ut("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,Mt[v.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,Mt[v.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,Mt[v.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,Xt[v.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,Xt[v.minFilter]),v.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,_e[v.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===Xe||v.minFilter!==ma&&v.minFilter!==Yi||v.type===Gn&&t.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){let B=t.get("EXT_texture_filter_anisotropic");i.texParameterf(P,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function K(P,v){let B=!1;P.__webglInit===void 0&&(P.__webglInit=!0,v.addEventListener("dispose",M));let W=v.source,q=d.get(W);q===void 0&&(q={},d.set(W,q));let st=O(v);if(st!==P.__cacheKey){q[st]===void 0&&(q[st]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,B=!0),q[st].usedTimes++;let lt=q[P.__cacheKey];lt!==void 0&&(q[P.__cacheKey].usedTimes--,lt.usedTimes===0&&A(v)),P.__cacheKey=st,P.__webglTexture=q[st].texture}return B}function ot(P,v,B){return Math.floor(Math.floor(P/B)/v)}function it(P,v,B,W){let st=P.updateRanges;if(st.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,v.width,v.height,B,W,v.data);else{st.sort((Pt,dt)=>Pt.start-dt.start);let lt=0;for(let Pt=1;Pt<st.length;Pt++){let dt=st[lt],ut=st[Pt],Dt=dt.start+dt.count,kt=ot(ut.start,v.width,4),Wt=ot(dt.start,v.width,4);ut.start<=Dt+1&&kt===Wt&&ot(ut.start+ut.count-1,v.width,4)===kt?dt.count=Math.max(dt.count,ut.start+ut.count-dt.start):(++lt,st[lt]=ut)}st.length=lt+1;let Y=e.getParameter(i.UNPACK_ROW_LENGTH),J=e.getParameter(i.UNPACK_SKIP_PIXELS),ht=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,v.width);for(let Pt=0,dt=st.length;Pt<dt;Pt++){let ut=st[Pt],Dt=Math.floor(ut.start/4),kt=Math.ceil(ut.count/4),Wt=Dt%v.width,U=Math.floor(Dt/v.width),rt=kt,Z=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Wt),e.pixelStorei(i.UNPACK_SKIP_ROWS,U),e.texSubImage2D(i.TEXTURE_2D,0,Wt,U,rt,Z,B,W,v.data)}P.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,Y),e.pixelStorei(i.UNPACK_SKIP_PIXELS,J),e.pixelStorei(i.UNPACK_SKIP_ROWS,ht)}}function zt(P,v,B){let W=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(W=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&(W=i.TEXTURE_3D);let q=K(P,v),st=v.source;e.bindTexture(W,P.__webglTexture,i.TEXTURE0+B);let lt=n.get(st);if(st.version!==lt.__version||q===!0){if(e.activeTexture(i.TEXTURE0+B),(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)===!1){let Z=te.getPrimaries(te.workingColorSpace),ft=v.colorSpace===bi?null:te.getPrimaries(v.colorSpace),_t=v.colorSpace===bi||Z===ft?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,_t)}e.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment);let J=m(v.image,!1,s.maxTextureSize);J=fn(v,J);let ht=r.convert(v.format,v.colorSpace),Pt=r.convert(v.type),dt=b(v.internalFormat,ht,Pt,v.normalized,v.colorSpace,v.isVideoTexture);se(W,v);let ut,Dt=v.mipmaps,kt=v.isVideoTexture!==!0,Wt=lt.__version===void 0||q===!0,U=st.dataReady,rt=T(v,J);if(v.isDepthTexture)dt=R(v.format===Zi,v.type),Wt&&(kt?e.texStorage2D(i.TEXTURE_2D,1,dt,J.width,J.height):e.texImage2D(i.TEXTURE_2D,0,dt,J.width,J.height,0,ht,Pt,null));else if(v.isDataTexture)if(Dt.length>0){kt&&Wt&&e.texStorage2D(i.TEXTURE_2D,rt,dt,Dt[0].width,Dt[0].height);for(let Z=0,ft=Dt.length;Z<ft;Z++)ut=Dt[Z],kt?U&&e.texSubImage2D(i.TEXTURE_2D,Z,0,0,ut.width,ut.height,ht,Pt,ut.data):e.texImage2D(i.TEXTURE_2D,Z,dt,ut.width,ut.height,0,ht,Pt,ut.data);v.generateMipmaps=!1}else kt?(Wt&&e.texStorage2D(i.TEXTURE_2D,rt,dt,J.width,J.height),U&&it(v,J,ht,Pt)):e.texImage2D(i.TEXTURE_2D,0,dt,J.width,J.height,0,ht,Pt,J.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){kt&&Wt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,rt,dt,Dt[0].width,Dt[0].height,J.depth);for(let Z=0,ft=Dt.length;Z<ft;Z++)if(ut=Dt[Z],v.format!==Nn)if(ht!==null)if(kt){if(U)if(v.layerUpdates.size>0){let _t=Lh(ut.width,ut.height,v.format,v.type);for(let tt of v.layerUpdates){let Ct=ut.data.subarray(tt*_t/ut.data.BYTES_PER_ELEMENT,(tt+1)*_t/ut.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Z,0,0,tt,ut.width,ut.height,1,ht,Ct)}v.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Z,0,0,0,ut.width,ut.height,J.depth,ht,ut.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Z,dt,ut.width,ut.height,J.depth,0,ut.data,0,0);else Ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else kt?U&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Z,0,0,0,ut.width,ut.height,J.depth,ht,Pt,ut.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Z,dt,ut.width,ut.height,J.depth,0,ht,Pt,ut.data)}else{kt&&Wt&&e.texStorage2D(i.TEXTURE_2D,rt,dt,Dt[0].width,Dt[0].height);for(let Z=0,ft=Dt.length;Z<ft;Z++)ut=Dt[Z],v.format!==Nn?ht!==null?kt?U&&e.compressedTexSubImage2D(i.TEXTURE_2D,Z,0,0,ut.width,ut.height,ht,ut.data):e.compressedTexImage2D(i.TEXTURE_2D,Z,dt,ut.width,ut.height,0,ut.data):Ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):kt?U&&e.texSubImage2D(i.TEXTURE_2D,Z,0,0,ut.width,ut.height,ht,Pt,ut.data):e.texImage2D(i.TEXTURE_2D,Z,dt,ut.width,ut.height,0,ht,Pt,ut.data)}else if(v.isDataArrayTexture)if(kt){if(Wt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,rt,dt,J.width,J.height,J.depth),U)if(v.layerUpdates.size>0){let Z=Lh(J.width,J.height,v.format,v.type);for(let ft of v.layerUpdates){let _t=J.data.subarray(ft*Z/J.data.BYTES_PER_ELEMENT,(ft+1)*Z/J.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ft,J.width,J.height,1,ht,Pt,_t)}v.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,ht,Pt,J.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,dt,J.width,J.height,J.depth,0,ht,Pt,J.data);else if(v.isData3DTexture)kt?(Wt&&e.texStorage3D(i.TEXTURE_3D,rt,dt,J.width,J.height,J.depth),U&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,ht,Pt,J.data)):e.texImage3D(i.TEXTURE_3D,0,dt,J.width,J.height,J.depth,0,ht,Pt,J.data);else if(v.isFramebufferTexture){if(Wt)if(kt)e.texStorage2D(i.TEXTURE_2D,rt,dt,J.width,J.height);else{let Z=J.width,ft=J.height;for(let _t=0;_t<rt;_t++)e.texImage2D(i.TEXTURE_2D,_t,dt,Z,ft,0,ht,Pt,null),Z>>=1,ft>>=1}}else if(v.isHTMLTexture){if("texElementImage2D"in i){let Z=i.canvas;if(Z.hasAttribute("layoutsubtree")||Z.setAttribute("layoutsubtree","true"),J.parentNode!==Z){Z.appendChild(J),u.add(v),Z.onpaint=ft=>{let _t=ft.changedElements;for(let tt of u)_t.includes(tt.image)&&(tt.needsUpdate=!0)},Z.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,J);else{let _t=i.RGBA,tt=i.RGBA,Ct=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,_t,tt,Ct,J)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Dt.length>0){if(kt&&Wt){let Z=oe(Dt[0]);e.texStorage2D(i.TEXTURE_2D,rt,dt,Z.width,Z.height)}for(let Z=0,ft=Dt.length;Z<ft;Z++)ut=Dt[Z],kt?U&&e.texSubImage2D(i.TEXTURE_2D,Z,0,0,ht,Pt,ut):e.texImage2D(i.TEXTURE_2D,Z,dt,ht,Pt,ut);v.generateMipmaps=!1}else if(kt){if(Wt){let Z=oe(J);e.texStorage2D(i.TEXTURE_2D,rt,dt,Z.width,Z.height)}U&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ht,Pt,J)}else e.texImage2D(i.TEXTURE_2D,0,dt,ht,Pt,J);g(v)&&w(W),lt.__version=st.version,v.onUpdate&&v.onUpdate(v)}P.__version=v.version}function Gt(P,v,B){if(v.image.length!==6)return;let W=K(P,v),q=v.source;e.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+B);let st=n.get(q);if(q.version!==st.__version||W===!0){e.activeTexture(i.TEXTURE0+B);let lt=te.getPrimaries(te.workingColorSpace),Y=v.colorSpace===bi?null:te.getPrimaries(v.colorSpace),J=v.colorSpace===bi||lt===Y?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);let ht=v.isCompressedTexture||v.image[0].isCompressedTexture,Pt=v.image[0]&&v.image[0].isDataTexture,dt=[];for(let tt=0;tt<6;tt++)!ht&&!Pt?dt[tt]=m(v.image[tt],!0,s.maxCubemapSize):dt[tt]=Pt?v.image[tt].image:v.image[tt],dt[tt]=fn(v,dt[tt]);let ut=dt[0],Dt=r.convert(v.format,v.colorSpace),kt=r.convert(v.type),Wt=b(v.internalFormat,Dt,kt,v.normalized,v.colorSpace),U=v.isVideoTexture!==!0,rt=st.__version===void 0||W===!0,Z=q.dataReady,ft=T(v,ut);se(i.TEXTURE_CUBE_MAP,v);let _t;if(ht){U&&rt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ft,Wt,ut.width,ut.height);for(let tt=0;tt<6;tt++){_t=dt[tt].mipmaps;for(let Ct=0;Ct<_t.length;Ct++){let At=_t[Ct];v.format!==Nn?Dt!==null?U?Z&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Ct,0,0,At.width,At.height,Dt,At.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Ct,Wt,At.width,At.height,0,At.data):Ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):U?Z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Ct,0,0,At.width,At.height,Dt,kt,At.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Ct,Wt,At.width,At.height,0,Dt,kt,At.data)}}}else{if(_t=v.mipmaps,U&&rt){_t.length>0&&ft++;let tt=oe(dt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ft,Wt,tt.width,tt.height)}for(let tt=0;tt<6;tt++)if(Pt){U?Z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,dt[tt].width,dt[tt].height,Dt,kt,dt[tt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,Wt,dt[tt].width,dt[tt].height,0,Dt,kt,dt[tt].data);for(let Ct=0;Ct<_t.length;Ct++){let Te=_t[Ct].image[tt].image;U?Z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Ct+1,0,0,Te.width,Te.height,Dt,kt,Te.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Ct+1,Wt,Te.width,Te.height,0,Dt,kt,Te.data)}}else{U?Z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,Dt,kt,dt[tt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,Wt,Dt,kt,dt[tt]);for(let Ct=0;Ct<_t.length;Ct++){let At=_t[Ct];U?Z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Ct+1,0,0,Dt,kt,At.image[tt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Ct+1,Wt,Dt,kt,At.image[tt])}}}g(v)&&w(i.TEXTURE_CUBE_MAP),st.__version=q.version,v.onUpdate&&v.onUpdate(v)}P.__version=v.version}function Ft(P,v,B,W,q,st){let lt=r.convert(B.format,B.colorSpace),Y=r.convert(B.type),J=b(B.internalFormat,lt,Y,B.normalized,B.colorSpace),ht=n.get(v),Pt=n.get(B);if(Pt.__renderTarget=v,!ht.__hasExternalTextures){let dt=Math.max(1,v.width>>st),ut=Math.max(1,v.height>>st);q===i.TEXTURE_3D||q===i.TEXTURE_2D_ARRAY?e.texImage3D(q,st,J,dt,ut,v.depth,0,lt,Y,null):e.texImage2D(q,st,J,dt,ut,0,lt,Y,null)}e.bindFramebuffer(i.FRAMEBUFFER,P),Ne(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,W,q,Pt.__webglTexture,0,we(v)):(q===i.TEXTURE_2D||q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,W,q,Pt.__webglTexture,st),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ce(P,v,B){if(i.bindRenderbuffer(i.RENDERBUFFER,P),v.depthBuffer){let W=v.depthTexture,q=W&&W.isDepthTexture?W.type:null,st=R(v.stencilBuffer,q),lt=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Ne(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,we(v),st,v.width,v.height):B?i.renderbufferStorageMultisample(i.RENDERBUFFER,we(v),st,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,st,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,lt,i.RENDERBUFFER,P)}else{let W=v.textures;for(let q=0;q<W.length;q++){let st=W[q],lt=r.convert(st.format,st.colorSpace),Y=r.convert(st.type),J=b(st.internalFormat,lt,Y,st.normalized,st.colorSpace);Ne(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,we(v),J,v.width,v.height):B?i.renderbufferStorageMultisample(i.RENDERBUFFER,we(v),J,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,J,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Qt(P,v,B){let W=v.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,P),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let q=n.get(v.depthTexture);if(q.__renderTarget=v,(!q.__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),W){if(q.__webglInit===void 0&&(q.__webglInit=!0,v.depthTexture.addEventListener("dispose",M)),q.__webglTexture===void 0){q.__webglTexture=i.createTexture(),e.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture),se(i.TEXTURE_CUBE_MAP,v.depthTexture);let ht=r.convert(v.depthTexture.format),Pt=r.convert(v.depthTexture.type),dt;v.depthTexture.format===jn?dt=i.DEPTH_COMPONENT24:v.depthTexture.format===Zi&&(dt=i.DEPTH24_STENCIL8);for(let ut=0;ut<6;ut++)i.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,dt,v.width,v.height,0,ht,Pt,null)}}else X(v.depthTexture,0);let st=q.__webglTexture,lt=we(v),Y=W?i.TEXTURE_CUBE_MAP_POSITIVE_X+B:i.TEXTURE_2D,J=v.depthTexture.format===Zi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(v.depthTexture.format===jn)Ne(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,J,Y,st,0,lt):i.framebufferTexture2D(i.FRAMEBUFFER,J,Y,st,0);else if(v.depthTexture.format===Zi)Ne(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,J,Y,st,0,lt):i.framebufferTexture2D(i.FRAMEBUFFER,J,Y,st,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ce(P){let v=n.get(P),B=P.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==P.depthTexture){let W=P.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),W){let q=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,W.removeEventListener("dispose",q)};W.addEventListener("dispose",q),v.__depthDisposeCallback=q}v.__boundDepthTexture=W}if(P.depthTexture&&!v.__autoAllocateDepthBuffer)if(B)for(let W=0;W<6;W++)Qt(v.__webglFramebuffer[W],P,W);else{let W=P.texture.mipmaps;W&&W.length>0?Qt(v.__webglFramebuffer[0],P,0):Qt(v.__webglFramebuffer,P,0)}else if(B){v.__webglDepthbuffer=[];for(let W=0;W<6;W++)if(e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[W]),v.__webglDepthbuffer[W]===void 0)v.__webglDepthbuffer[W]=i.createRenderbuffer(),Ce(v.__webglDepthbuffer[W],P,!1);else{let q=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,st=v.__webglDepthbuffer[W];i.bindRenderbuffer(i.RENDERBUFFER,st),i.framebufferRenderbuffer(i.FRAMEBUFFER,q,i.RENDERBUFFER,st)}}else{let W=P.texture.mipmaps;if(W&&W.length>0?e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=i.createRenderbuffer(),Ce(v.__webglDepthbuffer,P,!1);else{let q=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,st=v.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,st),i.framebufferRenderbuffer(i.FRAMEBUFFER,q,i.RENDERBUFFER,st)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function re(P,v,B){let W=n.get(P);v!==void 0&&Ft(W.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),B!==void 0&&ce(P)}function ne(P){let v=P.texture,B=n.get(P),W=n.get(v);P.addEventListener("dispose",x);let q=P.textures,st=P.isWebGLCubeRenderTarget===!0,lt=q.length>1;if(lt||(W.__webglTexture===void 0&&(W.__webglTexture=i.createTexture()),W.__version=v.version,a.memory.textures++),st){B.__webglFramebuffer=[];for(let Y=0;Y<6;Y++)if(v.mipmaps&&v.mipmaps.length>0){B.__webglFramebuffer[Y]=[];for(let J=0;J<v.mipmaps.length;J++)B.__webglFramebuffer[Y][J]=i.createFramebuffer()}else B.__webglFramebuffer[Y]=i.createFramebuffer()}else{if(v.mipmaps&&v.mipmaps.length>0){B.__webglFramebuffer=[];for(let Y=0;Y<v.mipmaps.length;Y++)B.__webglFramebuffer[Y]=i.createFramebuffer()}else B.__webglFramebuffer=i.createFramebuffer();if(lt)for(let Y=0,J=q.length;Y<J;Y++){let ht=n.get(q[Y]);ht.__webglTexture===void 0&&(ht.__webglTexture=i.createTexture(),a.memory.textures++)}if(P.samples>0&&Ne(P)===!1){B.__webglMultisampledFramebuffer=i.createFramebuffer(),B.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let Y=0;Y<q.length;Y++){let J=q[Y];B.__webglColorRenderbuffer[Y]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,B.__webglColorRenderbuffer[Y]);let ht=r.convert(J.format,J.colorSpace),Pt=r.convert(J.type),dt=b(J.internalFormat,ht,Pt,J.normalized,J.colorSpace,P.isXRRenderTarget===!0),ut=we(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,ut,dt,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Y,i.RENDERBUFFER,B.__webglColorRenderbuffer[Y])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(B.__webglDepthRenderbuffer=i.createRenderbuffer(),Ce(B.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(st){e.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture),se(i.TEXTURE_CUBE_MAP,v);for(let Y=0;Y<6;Y++)if(v.mipmaps&&v.mipmaps.length>0)for(let J=0;J<v.mipmaps.length;J++)Ft(B.__webglFramebuffer[Y][J],P,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,J);else Ft(B.__webglFramebuffer[Y],P,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0);g(v)&&w(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(lt){for(let Y=0,J=q.length;Y<J;Y++){let ht=q[Y],Pt=n.get(ht),dt=i.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(dt=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(dt,Pt.__webglTexture),se(dt,ht),Ft(B.__webglFramebuffer,P,ht,i.COLOR_ATTACHMENT0+Y,dt,0),g(ht)&&w(dt)}e.unbindTexture()}else{let Y=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(Y=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Y,W.__webglTexture),se(Y,v),v.mipmaps&&v.mipmaps.length>0)for(let J=0;J<v.mipmaps.length;J++)Ft(B.__webglFramebuffer[J],P,v,i.COLOR_ATTACHMENT0,Y,J);else Ft(B.__webglFramebuffer,P,v,i.COLOR_ATTACHMENT0,Y,0);g(v)&&w(Y),e.unbindTexture()}P.depthBuffer&&ce(P)}function De(P){let v=P.textures;for(let B=0,W=v.length;B<W;B++){let q=v[B];if(g(q)){let st=C(P),lt=n.get(q).__webglTexture;e.bindTexture(st,lt),w(st),e.unbindTexture()}}}let ke=[],Ge=[];function Ye(P){if(P.samples>0){if(Ne(P)===!1){let v=P.textures,B=P.width,W=P.height,q=i.COLOR_BUFFER_BIT,st=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,lt=n.get(P),Y=v.length>1;if(Y)for(let ht=0;ht<v.length;ht++)e.bindFramebuffer(i.FRAMEBUFFER,lt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,lt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,lt.__webglMultisampledFramebuffer);let J=P.texture.mipmaps;J&&J.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,lt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,lt.__webglFramebuffer);for(let ht=0;ht<v.length;ht++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(q|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(q|=i.STENCIL_BUFFER_BIT)),Y){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,lt.__webglColorRenderbuffer[ht]);let Pt=n.get(v[ht]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Pt,0)}i.blitFramebuffer(0,0,B,W,0,0,B,W,q,i.NEAREST),l===!0&&(ke.length=0,Ge.length=0,ke.push(i.COLOR_ATTACHMENT0+ht),P.depthBuffer&&P.resolveDepthBuffer===!1&&(ke.push(st),Ge.push(st),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Ge)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ke))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Y)for(let ht=0;ht<v.length;ht++){e.bindFramebuffer(i.FRAMEBUFFER,lt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.RENDERBUFFER,lt.__webglColorRenderbuffer[ht]);let Pt=n.get(v[ht]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,lt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.TEXTURE_2D,Pt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,lt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&l){let v=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[v])}}}function we(P){return Math.min(s.maxSamples,P.samples)}function Ne(P){let v=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function F(P){let v=a.render.frame;f.get(P)!==v&&(f.set(P,v),P.update())}function fn(P,v){let B=P.colorSpace,W=P.format,q=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||B!==Gr&&B!==bi&&(te.getTransfer(B)===ae?(W!==Nn||q!==xn)&&Ut("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ot("WebGLTextures: Unsupported texture color space:",B)),v}function oe(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=G,this.resetTextureUnits=L,this.getTextureUnits=z,this.setTextureUnits=D,this.setTexture2D=X,this.setTexture2DArray=Q,this.setTexture3D=at,this.setTextureCube=xt,this.rebindTextures=re,this.setupRenderTarget=ne,this.updateRenderTargetMipmap=De,this.updateMultisampleRenderTarget=Ye,this.setupDepthRenderbuffer=ce,this.setupFrameBufferTexture=Ft,this.useMultisampledRTT=Ne,this.isReversedDepthBuffer=function(){return e.buffers.depth.getReversed()}}function lv(i,t){function e(n,s=bi){let r,a=te.getTransfer(s);if(n===xn)return i.UNSIGNED_BYTE;if(n===nl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===il)return i.UNSIGNED_SHORT_5_5_5_1;if(n===bh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Mh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===vh)return i.BYTE;if(n===yh)return i.SHORT;if(n===gr)return i.UNSIGNED_SHORT;if(n===el)return i.INT;if(n===Hn)return i.UNSIGNED_INT;if(n===Gn)return i.FLOAT;if(n===ii)return i.HALF_FLOAT;if(n===Sh)return i.ALPHA;if(n===wh)return i.RGB;if(n===Nn)return i.RGBA;if(n===jn)return i.DEPTH_COMPONENT;if(n===Zi)return i.DEPTH_STENCIL;if(n===Th)return i.RED;if(n===sl)return i.RED_INTEGER;if(n===Ji)return i.RG;if(n===rl)return i.RG_INTEGER;if(n===al)return i.RGBA_INTEGER;if(n===ga||n===xa||n===_a||n===va)if(a===ae)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ga)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===xa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===_a)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===va)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ga)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===xa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===_a)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===va)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ol||n===ll||n===cl||n===hl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ol)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ll)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===cl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===hl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ul||n===fl||n===dl||n===pl||n===ml||n===ya||n===gl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ul||n===fl)return a===ae?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===dl)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===pl)return r.COMPRESSED_R11_EAC;if(n===ml)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ya)return r.COMPRESSED_RG11_EAC;if(n===gl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===xl||n===_l||n===vl||n===yl||n===bl||n===Ml||n===Sl||n===wl||n===Tl||n===Al||n===El||n===Cl||n===Rl||n===Pl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===xl)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===_l)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===vl)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===yl)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===bl)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ml)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Sl)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===wl)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Tl)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Al)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===El)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Cl)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Rl)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Pl)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Il||n===Ll||n===Dl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Il)return a===ae?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ll)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Dl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Nl||n===Ul||n===ba||n===Fl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Nl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ul)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ba)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Fl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===xr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var cv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,hv=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Kh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Kr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new wn({vertexShader:cv,fragmentShader:hv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new xe(new Gi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},jh=class extends Qn{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,f=null,u=null,h=null,d=null,p=null,_=typeof XRWebGLBinding<"u",m=new Kh,g={},w=e.getContextAttributes(),C=null,b=null,R=[],T=[],M=new bt,x=null,y=new $e;y.viewport=new ye;let A=new $e;A.viewport=new ye;let E=[y,A],I=new Zo,L=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let ot=R[K];return ot===void 0&&(ot=new rr,R[K]=ot),ot.getTargetRaySpace()},this.getControllerGrip=function(K){let ot=R[K];return ot===void 0&&(ot=new rr,R[K]=ot),ot.getGripSpace()},this.getHand=function(K){let ot=R[K];return ot===void 0&&(ot=new rr,R[K]=ot),ot.getHandSpace()};function D(K){let ot=T.indexOf(K.inputSource);if(ot===-1)return;let it=R[ot];it!==void 0&&(it.update(K.inputSource,K.frame,c||a),it.dispatchEvent({type:K.type,data:K.inputSource}))}function G(){s.removeEventListener("select",D),s.removeEventListener("selectstart",D),s.removeEventListener("selectend",D),s.removeEventListener("squeeze",D),s.removeEventListener("squeezestart",D),s.removeEventListener("squeezeend",D),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",O);for(let K=0;K<R.length;K++){let ot=T[K];ot!==null&&(T[K]=null,R[K].disconnect(ot))}L=null,z=null,m.reset();for(let K in g)delete g[K];t.setRenderTarget(C),d=null,h=null,u=null,s=null,b=null,se.stop(),n.isPresenting=!1,t.setPixelRatio(x),t.setSize(M.width,M.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,n.isPresenting===!0&&Ut("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,n.isPresenting===!0&&Ut("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return h!==null?h:d},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(C=t.getRenderTarget(),s.addEventListener("select",D),s.addEventListener("selectstart",D),s.addEventListener("selectend",D),s.addEventListener("squeeze",D),s.addEventListener("squeezestart",D),s.addEventListener("squeezeend",D),s.addEventListener("end",G),s.addEventListener("inputsourceschange",O),w.xrCompatible!==!0&&await e.makeXRCompatible(),x=t.getPixelRatio(),t.getSize(M),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let it=null,zt=null,Gt=null;w.depth&&(Gt=w.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,it=w.stencil?Zi:jn,zt=w.stencil?xr:Hn);let Ft={colorFormat:e.RGBA8,depthFormat:Gt,scaleFactor:r};u=this.getBinding(),h=u.createProjectionLayer(Ft),s.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),b=new Mn(h.textureWidth,h.textureHeight,{format:Nn,type:xn,depthTexture:new yi(h.textureWidth,h.textureHeight,zt,void 0,void 0,void 0,void 0,void 0,void 0,it),stencilBuffer:w.stencil,colorSpace:t.outputColorSpace,samples:w.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}else{let it={antialias:w.antialias,alpha:!0,depth:w.depth,stencil:w.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,it),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),b=new Mn(d.framebufferWidth,d.framebufferHeight,{format:Nn,type:xn,colorSpace:t.outputColorSpace,stencilBuffer:w.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),se.setContext(s),se.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function O(K){for(let ot=0;ot<K.removed.length;ot++){let it=K.removed[ot],zt=T.indexOf(it);zt>=0&&(T[zt]=null,R[zt].disconnect(it))}for(let ot=0;ot<K.added.length;ot++){let it=K.added[ot],zt=T.indexOf(it);if(zt===-1){for(let Ft=0;Ft<R.length;Ft++)if(Ft>=T.length){T.push(it),zt=Ft;break}else if(T[Ft]===null){T[Ft]=it,zt=Ft;break}if(zt===-1)break}let Gt=R[zt];Gt&&Gt.connect(it)}}let X=new N,Q=new N;function at(K,ot,it){X.setFromMatrixPosition(ot.matrixWorld),Q.setFromMatrixPosition(it.matrixWorld);let zt=X.distanceTo(Q),Gt=ot.projectionMatrix.elements,Ft=it.projectionMatrix.elements,Ce=Gt[14]/(Gt[10]-1),Qt=Gt[14]/(Gt[10]+1),ce=(Gt[9]+1)/Gt[5],re=(Gt[9]-1)/Gt[5],ne=(Gt[8]-1)/Gt[0],De=(Ft[8]+1)/Ft[0],ke=Ce*ne,Ge=Ce*De,Ye=zt/(-ne+De),we=Ye*-ne;if(ot.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(we),K.translateZ(Ye),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),Gt[10]===-1)K.projectionMatrix.copy(ot.projectionMatrix),K.projectionMatrixInverse.copy(ot.projectionMatrixInverse);else{let Ne=Ce+Ye,F=Qt+Ye,fn=ke-we,oe=Ge+(zt-we),P=ce*Qt/F*Ne,v=re*Qt/F*Ne;K.projectionMatrix.makePerspective(fn,oe,P,v,Ne,F),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function xt(K,ot){ot===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(ot.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let ot=K.near,it=K.far;m.texture!==null&&(m.depthNear>0&&(ot=m.depthNear),m.depthFar>0&&(it=m.depthFar)),I.near=A.near=y.near=ot,I.far=A.far=y.far=it,(L!==I.near||z!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),L=I.near,z=I.far),I.layers.mask=K.layers.mask|6,y.layers.mask=I.layers.mask&-5,A.layers.mask=I.layers.mask&-3;let zt=K.parent,Gt=I.cameras;xt(I,zt);for(let Ft=0;Ft<Gt.length;Ft++)xt(Gt[Ft],zt);Gt.length===2?at(I,y,A):I.projectionMatrix.copy(y.projectionMatrix),Mt(K,I,zt)};function Mt(K,ot,it){it===null?K.matrix.copy(ot.matrixWorld):(K.matrix.copy(it.matrixWorld),K.matrix.invert(),K.matrix.multiply(ot.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(ot.projectionMatrix),K.projectionMatrixInverse.copy(ot.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=So*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(h===null&&d===null))return l},this.setFoveation=function(K){l=K,h!==null&&(h.fixedFoveation=K),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=K)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(I)},this.getCameraTexture=function(K){return g[K]};let Xt=null;function _e(K,ot){if(f=ot.getViewerPose(c||a),p=ot,f!==null){let it=f.views;d!==null&&(t.setRenderTargetFramebuffer(b,d.framebuffer),t.setRenderTarget(b));let zt=!1;it.length!==I.cameras.length&&(I.cameras.length=0,zt=!0);for(let Qt=0;Qt<it.length;Qt++){let ce=it[Qt],re=null;if(d!==null)re=d.getViewport(ce);else{let De=u.getViewSubImage(h,ce);re=De.viewport,Qt===0&&(t.setRenderTargetTextures(b,De.colorTexture,De.depthStencilTexture),t.setRenderTarget(b))}let ne=E[Qt];ne===void 0&&(ne=new $e,ne.layers.enable(Qt),ne.viewport=new ye,E[Qt]=ne),ne.matrix.fromArray(ce.transform.matrix),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.projectionMatrix.fromArray(ce.projectionMatrix),ne.projectionMatrixInverse.copy(ne.projectionMatrix).invert(),ne.viewport.set(re.x,re.y,re.width,re.height),Qt===0&&(I.matrix.copy(ne.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),zt===!0&&I.cameras.push(ne)}let Gt=s.enabledFeatures;if(Gt&&Gt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=n.getBinding();let Qt=u.getDepthInformation(it[0]);Qt&&Qt.isValid&&Qt.texture&&m.init(Qt,s.renderState)}if(Gt&&Gt.includes("camera-access")&&_){t.state.unbindTexture(),u=n.getBinding();for(let Qt=0;Qt<it.length;Qt++){let ce=it[Qt].camera;if(ce){let re=g[ce];re||(re=new Kr,g[ce]=re);let ne=u.getCameraImage(ce);re.sourceTexture=ne}}}}for(let it=0;it<R.length;it++){let zt=T[it],Gt=R[it];zt!==null&&Gt!==void 0&&Gt.update(zt,ot,c||a)}Xt&&Xt(K,ot),ot.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ot}),p=null}let se=new xd;se.setAnimationLoop(_e),this.setAnimationLoop=function(K){Xt=K},this.dispose=function(){}}},uv=new ge,Sd=new Vt;Sd.set(-1,0,0,0,1,0,0,0,1);function fv(i,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,Rh(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,w,C,b){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),u(m,g)):g.isMeshPhongMaterial?(r(m,g),f(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),h(m,g),g.isMeshPhysicalMaterial&&d(m,g,b)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),_(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,w,C):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===on&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===on&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let w=t.get(g),C=w.envMap,b=w.envMapRotation;C&&(m.envMap.value=C,m.envMapRotation.value.setFromMatrix4(uv.makeRotationFromEuler(b)).transpose(),C.isCubeTexture&&C.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Sd),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,w,C){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*w,m.scale.value=C*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function f(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function h(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,w){m.ior.value=g.ior,g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===on&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=w.texture,m.transmissionSamplerSize.value.set(w.width,w.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function _(m,g){let w=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(w.matrixWorld),m.nearDistance.value=w.shadow.camera.near,m.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function dv(i,t,e,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(b,R){let T=R.program;n.uniformBlockBinding(b,T)}function c(b,R){let T=s[b.id];T===void 0&&(m(b),T=f(b),s[b.id]=T,b.addEventListener("dispose",w));let M=R.program;n.updateUBOMapping(b,M);let x=t.render.frame;r[b.id]!==x&&(h(b),r[b.id]=x)}function f(b){let R=u();b.__bindingPointIndex=R;let T=i.createBuffer(),M=b.__size,x=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,T),i.bufferData(i.UNIFORM_BUFFER,M,x),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,R,T),T}function u(){for(let b=0;b<o;b++)if(a.indexOf(b)===-1)return a.push(b),b;return Ot("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(b){let R=s[b.id],T=b.uniforms,M=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,R);for(let x=0,y=T.length;x<y;x++){let A=T[x];if(Array.isArray(A))for(let E=0,I=A.length;E<I;E++)d(A[E],x,E,M);else d(A,x,0,M)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(b,R,T,M){if(_(b,R,T,M)===!0){let x=b.__offset,y=b.value;if(Array.isArray(y)){let A=0;for(let E=0;E<y.length;E++){let I=y[E],L=g(I);p(I,b.__data,A),typeof I!="number"&&typeof I!="boolean"&&!I.isMatrix3&&!ArrayBuffer.isView(I)&&(A+=L.storage/Float32Array.BYTES_PER_ELEMENT)}}else p(y,b.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,x,b.__data)}}function p(b,R,T){typeof b=="number"||typeof b=="boolean"?R[0]=b:b.isMatrix3?(R[0]=b.elements[0],R[1]=b.elements[1],R[2]=b.elements[2],R[3]=0,R[4]=b.elements[3],R[5]=b.elements[4],R[6]=b.elements[5],R[7]=0,R[8]=b.elements[6],R[9]=b.elements[7],R[10]=b.elements[8],R[11]=0):ArrayBuffer.isView(b)?R.set(new b.constructor(b.buffer,b.byteOffset,R.length)):b.toArray(R,T)}function _(b,R,T,M){let x=b.value,y=R+"_"+T;if(M[y]===void 0)return typeof x=="number"||typeof x=="boolean"?M[y]=x:ArrayBuffer.isView(x)?M[y]=x.slice():M[y]=x.clone(),!0;{let A=M[y];if(typeof x=="number"||typeof x=="boolean"){if(A!==x)return M[y]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(A.equals(x)===!1)return A.copy(x),!0}}return!1}function m(b){let R=b.uniforms,T=0,M=16;for(let y=0,A=R.length;y<A;y++){let E=Array.isArray(R[y])?R[y]:[R[y]];for(let I=0,L=E.length;I<L;I++){let z=E[I],D=Array.isArray(z.value)?z.value:[z.value];for(let G=0,O=D.length;G<O;G++){let X=D[G],Q=g(X),at=T%M,xt=at%Q.boundary,Mt=at+xt;T+=xt,Mt!==0&&M-Mt<Q.storage&&(T+=M-Mt),z.__data=new Float32Array(Q.storage/Float32Array.BYTES_PER_ELEMENT),z.__offset=T,T+=Q.storage}}}let x=T%M;return x>0&&(T+=M-x),b.__size=T,b.__cache={},this}function g(b){let R={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(R.boundary=4,R.storage=4):b.isVector2?(R.boundary=8,R.storage=8):b.isVector3||b.isColor?(R.boundary=16,R.storage=12):b.isVector4?(R.boundary=16,R.storage=16):b.isMatrix3?(R.boundary=48,R.storage=48):b.isMatrix4?(R.boundary=64,R.storage=64):b.isTexture?Ut("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(R.boundary=16,R.storage=b.byteLength):Ut("WebGLRenderer: Unsupported uniform value type.",b),R}function w(b){let R=b.target;R.removeEventListener("dispose",w);let T=a.indexOf(R.__bindingPointIndex);a.splice(T,1),i.deleteBuffer(s[R.id]),delete s[R.id],delete r[R.id]}function C(){for(let b in s)i.deleteBuffer(s[b]);a=[],s={},r={}}return{bind:l,update:c,dispose:C}}var pv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),si=null;function mv(){return si===null&&(si=new Eo(pv,16,16,Ji,ii),si.name="DFG_LUT",si.minFilter=Ze,si.magFilter=Ze,si.wrapS=Kn,si.wrapT=Kn,si.generateMipmaps=!1,si.needsUpdate=!0),si}var Wl=class{constructor(t={}){let{canvas:e=Of(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:h=!1,outputBufferType:d=xn}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let _=d,m=new Set([al,rl,sl]),g=new Set([xn,Hn,gr,xr,nl,il]),w=new Uint32Array(4),C=new Int32Array(4),b=new N,R=null,T=null,M=[],x=[],y=null;this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Vn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,E=!1,I=null,L=null,z=null,D=null;this._outputColorSpace=tn;let G=0,O=0,X=null,Q=-1,at=null,xt=new ye,Mt=new ye,Xt=null,_e=new Ht(0),se=0,K=e.width,ot=e.height,it=1,zt=null,Gt=null,Ft=new ye(0,0,K,ot),Ce=new ye(0,0,K,ot),Qt=!1,ce=new or,re=!1,ne=!1,De=new ge,ke=new N,Ge=new ye,Ye={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},we=!1;function Ne(){return X===null?it:1}let F=n;function fn(S,k){return e.getContext(S,k)}try{let S={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:f,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"185"}`),e.addEventListener("webglcontextlost",Te,!1),e.addEventListener("webglcontextrestored",pe,!1),e.addEventListener("webglcontextcreationerror",$n,!1),F===null){let k="webgl2";if(F=fn(k,S),F===null)throw fn(k)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}}catch(S){throw Ot("WebGLRenderer: "+S.message),S}let oe,P,v,B,W,q,st,lt,Y,J,ht,Pt,dt,ut,Dt,kt,Wt,U,rt,Z,ft,_t,tt;function Ct(){oe=new Mx(F),oe.init(),ft=new lv(F,oe),P=new px(F,oe,t,ft),v=new av(F,oe),P.reversedDepthBuffer&&h&&v.buffers.depth.setReversed(!0),L=F.createFramebuffer(),z=F.createFramebuffer(),D=F.createFramebuffer(),B=new Tx(F),W=new X_,q=new ov(F,oe,v,W,P,ft,B),st=new bx(A),lt=new Rm(F),_t=new fx(F,lt),Y=new Sx(F,lt,B,_t),J=new Ex(F,Y,lt,_t,B),U=new Ax(F,P,q),Dt=new mx(W),ht=new $_(A,st,oe,P,_t,Dt),Pt=new fv(A,W),dt=new Y_,ut=new tv(oe),Wt=new ux(A,st,v,J,p,l),kt=new rv(A,J,P),tt=new dv(F,B,P,v),rt=new dx(F,oe,B),Z=new wx(F,oe,B),B.programs=ht.programs,A.capabilities=P,A.extensions=oe,A.properties=W,A.renderLists=dt,A.shadowMap=kt,A.state=v,A.info=B}Ct(),_!==xn&&(y=new Rx(_,e.width,e.height,o,s,r));let At=new jh(A,F);this.xr=At,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let S=oe.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=oe.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return it},this.setPixelRatio=function(S){S!==void 0&&(it=S,this.setSize(K,ot,!1))},this.getSize=function(S){return S.set(K,ot)},this.setSize=function(S,k,$=!0){if(At.isPresenting){Ut("WebGLRenderer: Can't change size while VR device is presenting.");return}K=S,ot=k,e.width=Math.floor(S*it),e.height=Math.floor(k*it),$===!0&&(e.style.width=S+"px",e.style.height=k+"px"),y!==null&&y.setSize(e.width,e.height),this.setViewport(0,0,S,k)},this.getDrawingBufferSize=function(S){return S.set(K*it,ot*it).floor()},this.setDrawingBufferSize=function(S,k,$){K=S,ot=k,it=$,e.width=Math.floor(S*$),e.height=Math.floor(k*$),this.setViewport(0,0,S,k)},this.setEffects=function(S){if(_===xn){Ot("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(S){for(let k=0;k<S.length;k++)if(S[k].isOutputPass===!0){Ut("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}y.setEffects(S||[])},this.getCurrentViewport=function(S){return S.copy(xt)},this.getViewport=function(S){return S.copy(Ft)},this.setViewport=function(S,k,$,V){S.isVector4?Ft.set(S.x,S.y,S.z,S.w):Ft.set(S,k,$,V),v.viewport(xt.copy(Ft).multiplyScalar(it).round())},this.getScissor=function(S){return S.copy(Ce)},this.setScissor=function(S,k,$,V){S.isVector4?Ce.set(S.x,S.y,S.z,S.w):Ce.set(S,k,$,V),v.scissor(Mt.copy(Ce).multiplyScalar(it).round())},this.getScissorTest=function(){return Qt},this.setScissorTest=function(S){v.setScissorTest(Qt=S)},this.setOpaqueSort=function(S){zt=S},this.setTransparentSort=function(S){Gt=S},this.getClearColor=function(S){return S.copy(Wt.getClearColor())},this.setClearColor=function(){Wt.setClearColor(...arguments)},this.getClearAlpha=function(){return Wt.getClearAlpha()},this.setClearAlpha=function(){Wt.setClearAlpha(...arguments)},this.clear=function(S=!0,k=!0,$=!0){let V=0;if(S){let H=!1;if(X!==null){let gt=X.texture.format;H=m.has(gt)}if(H){let gt=X.texture.type,St=g.has(gt),mt=Wt.getClearColor(),Et=Wt.getClearAlpha(),It=mt.r,$t=mt.g,Yt=mt.b;St?(w[0]=It,w[1]=$t,w[2]=Yt,w[3]=Et,F.clearBufferuiv(F.COLOR,0,w)):(C[0]=It,C[1]=$t,C[2]=Yt,C[3]=Et,F.clearBufferiv(F.COLOR,0,C))}else V|=F.COLOR_BUFFER_BIT}k&&(V|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),$&&(V|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&F.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(S){S.setRenderer(this),I=S},this.dispose=function(){e.removeEventListener("webglcontextlost",Te,!1),e.removeEventListener("webglcontextrestored",pe,!1),e.removeEventListener("webglcontextcreationerror",$n,!1),Wt.dispose(),dt.dispose(),ut.dispose(),W.dispose(),st.dispose(),J.dispose(),_t.dispose(),tt.dispose(),ht.dispose(),At.dispose(),At.removeEventListener("sessionstart",pu),At.removeEventListener("sessionend",mu),as.stop()};function Te(S){S.preventDefault(),Eh("WebGLRenderer: Context Lost."),E=!0}function pe(){Eh("WebGLRenderer: Context Restored."),E=!1;let S=B.autoReset,k=kt.enabled,$=kt.autoUpdate,V=kt.needsUpdate,H=kt.type;Ct(),B.autoReset=S,kt.enabled=k,kt.autoUpdate=$,kt.needsUpdate=V,kt.type=H}function $n(S){Ot("WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function Xn(S){let k=S.target;k.removeEventListener("dispose",Xn),cp(k)}function cp(S){hp(S),W.remove(S)}function hp(S){let k=W.get(S).programs;k!==void 0&&(k.forEach(function($){ht.releaseProgram($)}),S.isShaderMaterial&&ht.releaseShaderCache(S))}this.renderBufferDirect=function(S,k,$,V,H,gt){k===null&&(k=Ye);let St=H.isMesh&&H.matrixWorld.determinantAffine()<0,mt=dp(S,k,$,V,H);v.setMaterial(V,St);let Et=$.index,It=1;if(V.wireframe===!0){if(Et=Y.getWireframeAttribute($),Et===void 0)return;It=2}let $t=$.drawRange,Yt=$.attributes.position,Lt=$t.start*It,le=($t.start+$t.count)*It;gt!==null&&(Lt=Math.max(Lt,gt.start*It),le=Math.min(le,(gt.start+gt.count)*It)),Et!==null?(Lt=Math.max(Lt,0),le=Math.min(le,Et.count)):Yt!=null&&(Lt=Math.max(Lt,0),le=Math.min(le,Yt.count));let Re=le-Lt;if(Re<0||Re===1/0)return;_t.setup(H,V,mt,$,Et);let Ae,he=rt;if(Et!==null&&(Ae=lt.get(Et),he=Z,he.setIndex(Ae)),H.isMesh)V.wireframe===!0?(v.setLineWidth(V.wireframeLinewidth*Ne()),he.setMode(F.LINES)):he.setMode(F.TRIANGLES);else if(H.isLine){let Ke=V.linewidth;Ke===void 0&&(Ke=1),v.setLineWidth(Ke*Ne()),H.isLineSegments?he.setMode(F.LINES):H.isLineLoop?he.setMode(F.LINE_LOOP):he.setMode(F.LINE_STRIP)}else H.isPoints?he.setMode(F.POINTS):H.isSprite&&he.setMode(F.TRIANGLES);if(H.isBatchedMesh)if(oe.get("WEBGL_multi_draw"))he.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let Ke=H._multiDrawStarts,yt=H._multiDrawCounts,vn=H._multiDrawCount,ie=Et?lt.get(Et).bytesPerElement:1,Cn=W.get(V).currentProgram.getUniforms();for(let qn=0;qn<vn;qn++)Cn.setValue(F,"_gl_DrawID",qn),he.render(Ke[qn]/ie,yt[qn])}else if(H.isInstancedMesh)he.renderInstances(Lt,Re,H.count);else if($.isInstancedBufferGeometry){let Ke=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,yt=Math.min($.instanceCount,Ke);he.renderInstances(Lt,Re,yt)}else he.render(Lt,Re)};function du(S,k,$){S.transparent===!0&&S.side===ei&&S.forceSinglePass===!1?(S.side=on,S.needsUpdate=!0,Ua(S,k,$),S.side=gi,S.needsUpdate=!0,Ua(S,k,$),S.side=ei):Ua(S,k,$)}this.compile=function(S,k,$=null){$===null&&($=S),T=ut.get($),T.init(k),x.push(T),$.traverseVisible(function(H){H.isLight&&H.layers.test(k.layers)&&(T.pushLight(H),H.castShadow&&T.pushShadow(H))}),S!==$&&S.traverseVisible(function(H){H.isLight&&H.layers.test(k.layers)&&(T.pushLight(H),H.castShadow&&T.pushShadow(H))}),T.setupLights();let V=new Set;return S.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let gt=H.material;if(gt)if(Array.isArray(gt))for(let St=0;St<gt.length;St++){let mt=gt[St];du(mt,$,H),V.add(mt)}else du(gt,$,H),V.add(gt)}),T=x.pop(),V},this.compileAsync=function(S,k,$=null){let V=this.compile(S,k,$);return new Promise(H=>{function gt(){if(V.forEach(function(St){W.get(St).currentProgram.isReady()&&V.delete(St)}),V.size===0){H(S);return}setTimeout(gt,10)}oe.get("KHR_parallel_shader_compile")!==null?gt():setTimeout(gt,10)})};let dc=null;function up(S){dc&&dc(S)}function pu(){as.stop()}function mu(){as.start()}let as=new xd;as.setAnimationLoop(up),typeof self<"u"&&as.setContext(self),this.setAnimationLoop=function(S){dc=S,At.setAnimationLoop(S),S===null?as.stop():as.start()},At.addEventListener("sessionstart",pu),At.addEventListener("sessionend",mu),this.render=function(S,k){if(k!==void 0&&k.isCamera!==!0){Ot("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;I!==null&&I.renderStart(S,k);let $=At.enabled===!0&&At.isPresenting===!0,V=y!==null&&(X===null||$)&&y.begin(A,X);if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),At.enabled===!0&&At.isPresenting===!0&&(y===null||y.isCompositing()===!1)&&(At.cameraAutoUpdate===!0&&At.updateCamera(k),k=At.getCamera()),S.isScene===!0&&S.onBeforeRender(A,S,k,X),T=ut.get(S,x.length),T.init(k),T.state.textureUnits=q.getTextureUnits(),x.push(T),De.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),ce.setFromProjectionMatrix(De,zn,k.reversedDepth),ne=this.localClippingEnabled,re=Dt.init(this.clippingPlanes,ne),R=dt.get(S,M.length),R.init(),M.push(R),At.enabled===!0&&At.isPresenting===!0){let St=A.xr.getDepthSensingMesh();St!==null&&pc(St,k,-1/0,A.sortObjects)}pc(S,k,0,A.sortObjects),R.finish(),A.sortObjects===!0&&R.sort(zt,Gt,k.reversedDepth),we=At.enabled===!1||At.isPresenting===!1||At.hasDepthSensing()===!1,we&&Wt.addToRenderList(R,S),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),re===!0&&Dt.beginShadows();let H=T.state.shadowsArray;if(kt.render(H,S,k),re===!0&&Dt.endShadows(),(V&&y.hasRenderPass())===!1){let St=R.opaque,mt=R.transmissive;if(T.setupLights(),k.isArrayCamera){let Et=k.cameras;if(mt.length>0)for(let It=0,$t=Et.length;It<$t;It++){let Yt=Et[It];xu(St,mt,S,Yt)}we&&Wt.render(S);for(let It=0,$t=Et.length;It<$t;It++){let Yt=Et[It];gu(R,S,Yt,Yt.viewport)}}else mt.length>0&&xu(St,mt,S,k),we&&Wt.render(S),gu(R,S,k)}X!==null&&O===0&&(q.updateMultisampleRenderTarget(X),q.updateRenderTargetMipmap(X)),V&&y.end(A),S.isScene===!0&&S.onAfterRender(A,S,k),_t.resetDefaultState(),Q=-1,at=null,x.pop(),x.length>0?(T=x[x.length-1],q.setTextureUnits(T.state.textureUnits),re===!0&&Dt.setGlobalState(A.clippingPlanes,T.state.camera)):T=null,M.pop(),M.length>0?R=M[M.length-1]:R=null,I!==null&&I.renderEnd()};function pc(S,k,$,V){if(S.visible===!1)return;if(S.layers.test(k.layers)){if(S.isGroup)$=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(k);else if(S.isLightProbeGrid)T.pushLightProbeGrid(S);else if(S.isLight)T.pushLight(S),S.castShadow&&T.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||ce.intersectsSprite(S)){V&&Ge.setFromMatrixPosition(S.matrixWorld).applyMatrix4(De);let St=J.update(S),mt=S.material;mt.visible&&R.push(S,St,mt,$,Ge.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||ce.intersectsObject(S))){let St=J.update(S),mt=S.material;if(V&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Ge.copy(S.boundingSphere.center)):(St.boundingSphere===null&&St.computeBoundingSphere(),Ge.copy(St.boundingSphere.center)),Ge.applyMatrix4(S.matrixWorld).applyMatrix4(De)),Array.isArray(mt)){let Et=St.groups;for(let It=0,$t=Et.length;It<$t;It++){let Yt=Et[It],Lt=mt[Yt.materialIndex];Lt&&Lt.visible&&R.push(S,St,Lt,$,Ge.z,Yt)}}else mt.visible&&R.push(S,St,mt,$,Ge.z,null)}}let gt=S.children;for(let St=0,mt=gt.length;St<mt;St++)pc(gt[St],k,$,V)}function gu(S,k,$,V){let{opaque:H,transmissive:gt,transparent:St}=S;T.setupLightsView($),re===!0&&Dt.setGlobalState(A.clippingPlanes,$),V&&v.viewport(xt.copy(V)),H.length>0&&Na(H,k,$),gt.length>0&&Na(gt,k,$),St.length>0&&Na(St,k,$),v.buffers.depth.setTest(!0),v.buffers.depth.setMask(!0),v.buffers.color.setMask(!0),v.setPolygonOffset(!1)}function xu(S,k,$,V){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[V.id]===void 0){let Lt=oe.has("EXT_color_buffer_half_float")||oe.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[V.id]=new Mn(1,1,{generateMipmaps:!0,type:Lt?ii:xn,minFilter:Yi,samples:Math.max(4,P.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:te.workingColorSpace})}let gt=T.state.transmissionRenderTarget[V.id],St=V.viewport||xt;gt.setSize(St.z*A.transmissionResolutionScale,St.w*A.transmissionResolutionScale);let mt=A.getRenderTarget(),Et=A.getActiveCubeFace(),It=A.getActiveMipmapLevel();A.setRenderTarget(gt),A.getClearColor(_e),se=A.getClearAlpha(),se<1&&A.setClearColor(16777215,.5),A.clear(),we&&Wt.render($);let $t=A.toneMapping;A.toneMapping=Vn;let Yt=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),T.setupLightsView(V),re===!0&&Dt.setGlobalState(A.clippingPlanes,V),Na(S,$,V),q.updateMultisampleRenderTarget(gt),q.updateRenderTargetMipmap(gt),oe.has("WEBGL_multisampled_render_to_texture")===!1){let Lt=!1;for(let le=0,Re=k.length;le<Re;le++){let Ae=k[le],{object:he,geometry:Ke,material:yt,group:vn}=Ae;if(yt.side===ei&&he.layers.test(V.layers)){let ie=yt.side;yt.side=on,yt.needsUpdate=!0,_u(he,$,V,Ke,yt,vn),yt.side=ie,yt.needsUpdate=!0,Lt=!0}}Lt===!0&&(q.updateMultisampleRenderTarget(gt),q.updateRenderTargetMipmap(gt))}A.setRenderTarget(mt,Et,It),A.setClearColor(_e,se),Yt!==void 0&&(V.viewport=Yt),A.toneMapping=$t}function Na(S,k,$){let V=k.isScene===!0?k.overrideMaterial:null;for(let H=0,gt=S.length;H<gt;H++){let St=S[H],{object:mt,geometry:Et,group:It}=St,$t=St.material;$t.allowOverride===!0&&V!==null&&($t=V),mt.layers.test($.layers)&&_u(mt,k,$,Et,$t,It)}}function _u(S,k,$,V,H,gt){S.onBeforeRender(A,k,$,V,H,gt),S.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),H.onBeforeRender(A,k,$,V,S,gt),H.transparent===!0&&H.side===ei&&H.forceSinglePass===!1?(H.side=on,H.needsUpdate=!0,A.renderBufferDirect($,k,V,H,S,gt),H.side=gi,H.needsUpdate=!0,A.renderBufferDirect($,k,V,H,S,gt),H.side=ei):A.renderBufferDirect($,k,V,H,S,gt),S.onAfterRender(A,k,$,V,H,gt)}function Ua(S,k,$){k.isScene!==!0&&(k=Ye);let V=W.get(S),H=T.state.lights,gt=T.state.shadowsArray,St=H.state.version,mt=ht.getParameters(S,H.state,gt,k,$,T.state.lightProbeGridArray),Et=ht.getProgramCacheKey(mt),It=V.programs;V.environment=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?k.environment:null,V.fog=k.fog;let $t=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap;V.envMap=st.get(S.envMap||V.environment,$t),V.envMapRotation=V.environment!==null&&S.envMap===null?k.environmentRotation:S.envMapRotation,It===void 0&&(S.addEventListener("dispose",Xn),It=new Map,V.programs=It);let Yt=It.get(Et);if(Yt!==void 0){if(V.currentProgram===Yt&&V.lightsStateVersion===St)return yu(S,mt),Yt}else mt.uniforms=ht.getUniforms(S),I!==null&&S.isNodeMaterial&&I.build(S,$,mt),S.onBeforeCompile(mt,A),Yt=ht.acquireProgram(mt,Et),It.set(Et,Yt),V.uniforms=mt.uniforms;let Lt=V.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Lt.clippingPlanes=Dt.uniform),yu(S,mt),V.needsLights=mp(S),V.lightsStateVersion=St,V.needsLights&&(Lt.ambientLightColor.value=H.state.ambient,Lt.lightProbe.value=H.state.probe,Lt.directionalLights.value=H.state.directional,Lt.directionalLightShadows.value=H.state.directionalShadow,Lt.spotLights.value=H.state.spot,Lt.spotLightShadows.value=H.state.spotShadow,Lt.rectAreaLights.value=H.state.rectArea,Lt.ltc_1.value=H.state.rectAreaLTC1,Lt.ltc_2.value=H.state.rectAreaLTC2,Lt.pointLights.value=H.state.point,Lt.pointLightShadows.value=H.state.pointShadow,Lt.hemisphereLights.value=H.state.hemi,Lt.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Lt.spotLightMatrix.value=H.state.spotLightMatrix,Lt.spotLightMap.value=H.state.spotLightMap,Lt.pointShadowMatrix.value=H.state.pointShadowMatrix),V.lightProbeGrid=T.state.lightProbeGridArray.length>0,V.currentProgram=Yt,V.uniformsList=null,Yt}function vu(S){if(S.uniformsList===null){let k=S.currentProgram.getUniforms();S.uniformsList=yr.seqWithValue(k.seq,S.uniforms)}return S.uniformsList}function yu(S,k){let $=W.get(S);$.outputColorSpace=k.outputColorSpace,$.batching=k.batching,$.batchingColor=k.batchingColor,$.instancing=k.instancing,$.instancingColor=k.instancingColor,$.instancingMorph=k.instancingMorph,$.skinning=k.skinning,$.morphTargets=k.morphTargets,$.morphNormals=k.morphNormals,$.morphColors=k.morphColors,$.morphTargetsCount=k.morphTargetsCount,$.numClippingPlanes=k.numClippingPlanes,$.numIntersection=k.numClipIntersection,$.vertexAlphas=k.vertexAlphas,$.vertexTangents=k.vertexTangents,$.toneMapping=k.toneMapping}function fp(S,k){if(S.length===0)return null;if(S.length===1)return S[0].texture!==null?S[0]:null;b.setFromMatrixPosition(k.matrixWorld);for(let $=0,V=S.length;$<V;$++){let H=S[$];if(H.texture!==null&&H.boundingBox.containsPoint(b))return H}return null}function dp(S,k,$,V,H){k.isScene!==!0&&(k=Ye),q.resetTextureUnits();let gt=k.fog,St=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?k.environment:null,mt=X===null?A.outputColorSpace:X.isXRRenderTarget===!0?X.texture.colorSpace:te.workingColorSpace,Et=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,It=st.get(V.envMap||St,Et),$t=V.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,Yt=!!$.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Lt=!!$.morphAttributes.position,le=!!$.morphAttributes.normal,Re=!!$.morphAttributes.color,Ae=Vn;V.toneMapped&&(X===null||X.isXRRenderTarget===!0)&&(Ae=A.toneMapping);let he=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,Ke=he!==void 0?he.length:0,yt=W.get(V),vn=T.state.lights;if(re===!0&&(ne===!0||S!==at)){let me=S===at&&V.id===Q;Dt.setState(V,S,me)}let ie=!1;V.version===yt.__version?(yt.needsLights&&yt.lightsStateVersion!==vn.state.version||yt.outputColorSpace!==mt||H.isBatchedMesh&&yt.batching===!1||!H.isBatchedMesh&&yt.batching===!0||H.isBatchedMesh&&yt.batchingColor===!0&&H.colorTexture===null||H.isBatchedMesh&&yt.batchingColor===!1&&H.colorTexture!==null||H.isInstancedMesh&&yt.instancing===!1||!H.isInstancedMesh&&yt.instancing===!0||H.isSkinnedMesh&&yt.skinning===!1||!H.isSkinnedMesh&&yt.skinning===!0||H.isInstancedMesh&&yt.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&yt.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&yt.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&yt.instancingMorph===!1&&H.morphTexture!==null||yt.envMap!==It||V.fog===!0&&yt.fog!==gt||yt.numClippingPlanes!==void 0&&(yt.numClippingPlanes!==Dt.numPlanes||yt.numIntersection!==Dt.numIntersection)||yt.vertexAlphas!==$t||yt.vertexTangents!==Yt||yt.morphTargets!==Lt||yt.morphNormals!==le||yt.morphColors!==Re||yt.toneMapping!==Ae||yt.morphTargetsCount!==Ke||!!yt.lightProbeGrid!=T.state.lightProbeGridArray.length>0)&&(ie=!0):(ie=!0,yt.__version=V.version);let Cn=yt.currentProgram;ie===!0&&(Cn=Ua(V,k,H),I&&V.isNodeMaterial&&I.onUpdateProgram(V,Cn,yt));let qn=!1,Ei=!1,Ds=!1,ue=Cn.getUniforms(),Pe=yt.uniforms;if(v.useProgram(Cn.program)&&(qn=!0,Ei=!0,Ds=!0),V.id!==Q&&(Q=V.id,Ei=!0),yt.needsLights){let me=fp(T.state.lightProbeGridArray,H);yt.lightProbeGrid!==me&&(yt.lightProbeGrid=me,Ei=!0)}if(qn||at!==S){v.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),ue.setValue(F,"projectionMatrix",S.projectionMatrix),ue.setValue(F,"viewMatrix",S.matrixWorldInverse);let Ri=ue.map.cameraPosition;Ri!==void 0&&Ri.setValue(F,ke.setFromMatrixPosition(S.matrixWorld)),P.logarithmicDepthBuffer&&ue.setValue(F,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&ue.setValue(F,"isOrthographic",S.isOrthographicCamera===!0),at!==S&&(at=S,Ei=!0,Ds=!0)}if(yt.needsLights&&(vn.state.directionalShadowMap.length>0&&ue.setValue(F,"directionalShadowMap",vn.state.directionalShadowMap,q),vn.state.spotShadowMap.length>0&&ue.setValue(F,"spotShadowMap",vn.state.spotShadowMap,q),vn.state.pointShadowMap.length>0&&ue.setValue(F,"pointShadowMap",vn.state.pointShadowMap,q)),H.isSkinnedMesh){ue.setOptional(F,H,"bindMatrix"),ue.setOptional(F,H,"bindMatrixInverse");let me=H.skeleton;me&&(me.boneTexture===null&&me.computeBoneTexture(),ue.setValue(F,"boneTexture",me.boneTexture,q))}H.isBatchedMesh&&(ue.setOptional(F,H,"batchingTexture"),ue.setValue(F,"batchingTexture",H._matricesTexture,q),ue.setOptional(F,H,"batchingIdTexture"),ue.setValue(F,"batchingIdTexture",H._indirectTexture,q),ue.setOptional(F,H,"batchingColorTexture"),H._colorsTexture!==null&&ue.setValue(F,"batchingColorTexture",H._colorsTexture,q));let Ci=$.morphAttributes;if((Ci.position!==void 0||Ci.normal!==void 0||Ci.color!==void 0)&&U.update(H,$,Cn),(Ei||yt.receiveShadow!==H.receiveShadow)&&(yt.receiveShadow=H.receiveShadow,ue.setValue(F,"receiveShadow",H.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&k.environment!==null&&(Pe.envMapIntensity.value=k.environmentIntensity),Pe.dfgLUT!==void 0&&(Pe.dfgLUT.value=mv()),Ei){if(ue.setValue(F,"toneMappingExposure",A.toneMappingExposure),yt.needsLights&&pp(Pe,Ds),gt&&V.fog===!0&&Pt.refreshFogUniforms(Pe,gt),Pt.refreshMaterialUniforms(Pe,V,it,ot,T.state.transmissionRenderTarget[S.id]),yt.needsLights&&yt.lightProbeGrid){let me=yt.lightProbeGrid;Pe.probesSH.value=me.texture,Pe.probesMin.value.copy(me.boundingBox.min),Pe.probesMax.value.copy(me.boundingBox.max),Pe.probesResolution.value.copy(me.resolution)}yr.upload(F,vu(yt),Pe,q)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(yr.upload(F,vu(yt),Pe,q),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&ue.setValue(F,"center",H.center),ue.setValue(F,"modelViewMatrix",H.modelViewMatrix),ue.setValue(F,"normalMatrix",H.normalMatrix),ue.setValue(F,"modelMatrix",H.matrixWorld),V.uniformsGroups!==void 0){let me=V.uniformsGroups;for(let Ri=0,Ns=me.length;Ri<Ns;Ri++){let bu=me[Ri];tt.update(bu,Cn),tt.bind(bu,Cn)}}return Cn}function pp(S,k){S.ambientLightColor.needsUpdate=k,S.lightProbe.needsUpdate=k,S.directionalLights.needsUpdate=k,S.directionalLightShadows.needsUpdate=k,S.pointLights.needsUpdate=k,S.pointLightShadows.needsUpdate=k,S.spotLights.needsUpdate=k,S.spotLightShadows.needsUpdate=k,S.rectAreaLights.needsUpdate=k,S.hemisphereLights.needsUpdate=k}function mp(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return G},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return X},this.setRenderTargetTextures=function(S,k,$){let V=W.get(S);V.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),W.get(S.texture).__webglTexture=k,W.get(S.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:$,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,k){let $=W.get(S);$.__webglFramebuffer=k,$.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(S,k=0,$=0){X=S,G=k,O=$;let V=null,H=!1,gt=!1;if(S){let mt=W.get(S);if(mt.__useDefaultFramebuffer!==void 0){v.bindFramebuffer(F.FRAMEBUFFER,mt.__webglFramebuffer),xt.copy(S.viewport),Mt.copy(S.scissor),Xt=S.scissorTest,v.viewport(xt),v.scissor(Mt),v.setScissorTest(Xt),Q=-1;return}else if(mt.__webglFramebuffer===void 0)q.setupRenderTarget(S);else if(mt.__hasExternalTextures)q.rebindTextures(S,W.get(S.texture).__webglTexture,W.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let $t=S.depthTexture;if(mt.__boundDepthTexture!==$t){if($t!==null&&W.has($t)&&(S.width!==$t.image.width||S.height!==$t.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");q.setupDepthRenderbuffer(S)}}let Et=S.texture;(Et.isData3DTexture||Et.isDataArrayTexture||Et.isCompressedArrayTexture)&&(gt=!0);let It=W.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(It[k])?V=It[k][$]:V=It[k],H=!0):S.samples>0&&q.useMultisampledRTT(S)===!1?V=W.get(S).__webglMultisampledFramebuffer:Array.isArray(It)?V=It[$]:V=It,xt.copy(S.viewport),Mt.copy(S.scissor),Xt=S.scissorTest}else xt.copy(Ft).multiplyScalar(it).floor(),Mt.copy(Ce).multiplyScalar(it).floor(),Xt=Qt;if($!==0&&(V=L),v.bindFramebuffer(F.FRAMEBUFFER,V)&&v.drawBuffers(S,V),v.viewport(xt),v.scissor(Mt),v.setScissorTest(Xt),H){let mt=W.get(S.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+k,mt.__webglTexture,$)}else if(gt){let mt=k;for(let Et=0;Et<S.textures.length;Et++){let It=W.get(S.textures[Et]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+Et,It.__webglTexture,$,mt)}}else if(S!==null&&$!==0){let mt=W.get(S.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,mt.__webglTexture,$)}Q=-1},this.readRenderTargetPixels=function(S,k,$,V,H,gt,St,mt=0){if(!(S&&S.isWebGLRenderTarget)){Ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Et=W.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&St!==void 0&&(Et=Et[St]),Et){v.bindFramebuffer(F.FRAMEBUFFER,Et);try{let It=S.textures[mt],$t=It.format,Yt=It.type;if(S.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+mt),!P.textureFormatReadable($t)){Ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!P.textureTypeReadable(Yt)){Ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=S.width-V&&$>=0&&$<=S.height-H&&F.readPixels(k,$,V,H,ft.convert($t),ft.convert(Yt),gt)}finally{let It=X!==null?W.get(X).__webglFramebuffer:null;v.bindFramebuffer(F.FRAMEBUFFER,It)}}},this.readRenderTargetPixelsAsync=async function(S,k,$,V,H,gt,St,mt=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Et=W.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&St!==void 0&&(Et=Et[St]),Et)if(k>=0&&k<=S.width-V&&$>=0&&$<=S.height-H){v.bindFramebuffer(F.FRAMEBUFFER,Et);let It=S.textures[mt],$t=It.format,Yt=It.type;if(S.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+mt),!P.textureFormatReadable($t))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!P.textureTypeReadable(Yt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Lt=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,Lt),F.bufferData(F.PIXEL_PACK_BUFFER,gt.byteLength,F.STREAM_READ),F.readPixels(k,$,V,H,ft.convert($t),ft.convert(Yt),0);let le=X!==null?W.get(X).__webglFramebuffer:null;v.bindFramebuffer(F.FRAMEBUFFER,le);let Re=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await zf(F,Re,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,Lt),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,gt),F.deleteBuffer(Lt),F.deleteSync(Re),gt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,k=null,$=0){let V=Math.pow(2,-$),H=Math.floor(S.image.width*V),gt=Math.floor(S.image.height*V),St=k!==null?k.x:0,mt=k!==null?k.y:0;q.setTexture2D(S,0),F.copyTexSubImage2D(F.TEXTURE_2D,$,0,0,St,mt,H,gt),v.unbindTexture()},this.copyTextureToTexture=function(S,k,$=null,V=null,H=0,gt=0){let St,mt,Et,It,$t,Yt,Lt,le,Re,Ae=S.isCompressedTexture?S.mipmaps[gt]:S.image;if($!==null)St=$.max.x-$.min.x,mt=$.max.y-$.min.y,Et=$.isBox3?$.max.z-$.min.z:1,It=$.min.x,$t=$.min.y,Yt=$.isBox3?$.min.z:0;else{let Pe=Math.pow(2,-H);St=Math.floor(Ae.width*Pe),mt=Math.floor(Ae.height*Pe),S.isDataArrayTexture?Et=Ae.depth:S.isData3DTexture?Et=Math.floor(Ae.depth*Pe):Et=1,It=0,$t=0,Yt=0}V!==null?(Lt=V.x,le=V.y,Re=V.z):(Lt=0,le=0,Re=0);let he=ft.convert(k.format),Ke=ft.convert(k.type),yt;k.isData3DTexture?(q.setTexture3D(k,0),yt=F.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(q.setTexture2DArray(k,0),yt=F.TEXTURE_2D_ARRAY):(q.setTexture2D(k,0),yt=F.TEXTURE_2D),v.activeTexture(F.TEXTURE0),v.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,k.flipY),v.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),v.pixelStorei(F.UNPACK_ALIGNMENT,k.unpackAlignment);let vn=v.getParameter(F.UNPACK_ROW_LENGTH),ie=v.getParameter(F.UNPACK_IMAGE_HEIGHT),Cn=v.getParameter(F.UNPACK_SKIP_PIXELS),qn=v.getParameter(F.UNPACK_SKIP_ROWS),Ei=v.getParameter(F.UNPACK_SKIP_IMAGES);v.pixelStorei(F.UNPACK_ROW_LENGTH,Ae.width),v.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Ae.height),v.pixelStorei(F.UNPACK_SKIP_PIXELS,It),v.pixelStorei(F.UNPACK_SKIP_ROWS,$t),v.pixelStorei(F.UNPACK_SKIP_IMAGES,Yt);let Ds=S.isDataArrayTexture||S.isData3DTexture,ue=k.isDataArrayTexture||k.isData3DTexture;if(S.isDepthTexture){let Pe=W.get(S),Ci=W.get(k),me=W.get(Pe.__renderTarget),Ri=W.get(Ci.__renderTarget);v.bindFramebuffer(F.READ_FRAMEBUFFER,me.__webglFramebuffer),v.bindFramebuffer(F.DRAW_FRAMEBUFFER,Ri.__webglFramebuffer);for(let Ns=0;Ns<Et;Ns++)Ds&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,W.get(S).__webglTexture,H,Yt+Ns),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,W.get(k).__webglTexture,gt,Re+Ns)),F.blitFramebuffer(It,$t,St,mt,Lt,le,St,mt,F.DEPTH_BUFFER_BIT,F.NEAREST);v.bindFramebuffer(F.READ_FRAMEBUFFER,null),v.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(H!==0||S.isRenderTargetTexture||W.has(S)){let Pe=W.get(S),Ci=W.get(k);v.bindFramebuffer(F.READ_FRAMEBUFFER,z),v.bindFramebuffer(F.DRAW_FRAMEBUFFER,D);for(let me=0;me<Et;me++)Ds?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Pe.__webglTexture,H,Yt+me):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Pe.__webglTexture,H),ue?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ci.__webglTexture,gt,Re+me):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Ci.__webglTexture,gt),H!==0?F.blitFramebuffer(It,$t,St,mt,Lt,le,St,mt,F.COLOR_BUFFER_BIT,F.NEAREST):ue?F.copyTexSubImage3D(yt,gt,Lt,le,Re+me,It,$t,St,mt):F.copyTexSubImage2D(yt,gt,Lt,le,It,$t,St,mt);v.bindFramebuffer(F.READ_FRAMEBUFFER,null),v.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else ue?S.isDataTexture||S.isData3DTexture?F.texSubImage3D(yt,gt,Lt,le,Re,St,mt,Et,he,Ke,Ae.data):k.isCompressedArrayTexture?F.compressedTexSubImage3D(yt,gt,Lt,le,Re,St,mt,Et,he,Ae.data):F.texSubImage3D(yt,gt,Lt,le,Re,St,mt,Et,he,Ke,Ae):S.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,gt,Lt,le,St,mt,he,Ke,Ae.data):S.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,gt,Lt,le,Ae.width,Ae.height,he,Ae.data):F.texSubImage2D(F.TEXTURE_2D,gt,Lt,le,St,mt,he,Ke,Ae);v.pixelStorei(F.UNPACK_ROW_LENGTH,vn),v.pixelStorei(F.UNPACK_IMAGE_HEIGHT,ie),v.pixelStorei(F.UNPACK_SKIP_PIXELS,Cn),v.pixelStorei(F.UNPACK_SKIP_ROWS,qn),v.pixelStorei(F.UNPACK_SKIP_IMAGES,Ei),gt===0&&k.generateMipmaps&&F.generateMipmap(yt),v.unbindTexture()},this.initRenderTarget=function(S){W.get(S).__webglFramebuffer===void 0&&q.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?q.setTextureCube(S,0):S.isData3DTexture?q.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?q.setTexture2DArray(S,0):q.setTexture2D(S,0),v.unbindTexture()},this.resetState=function(){G=0,O=0,X=null,v.reset(),_t.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return zn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=te._getDrawingBufferColorSpace(t),e.unpackColorSpace=te._getUnpackColorSpace()}};var ln={};ln.supported=!0;ln.ready=Promise.resolve();function An(i){if(!i)throw new Error("Assertion failed")}function ql(i){return i>>>1^-(i&1)}ln.decodeVertexBuffer=(i,t,e,n,s)=>{An(n[0]===160||n[0]===161);let r=n[0]&15,a=Math.min(8192/e&-16,256),o=new Uint8Array(a*e),l=r===0?e:e+e/4,c=n.length-l,f=n.slice(c,c+e),u=r===0?null:n.slice(c+e,c+l),h=1,d=[[0,2,4,8],[0,1,2,4],[1,2,4,8]];for(let _=0;_<t;_+=a){let m=Math.min(t-_,a),g=(m+15&-16)>>>4,w=(g+3&-4)>>>2,C=h;h+=r===0?0:e/4,o.fill(0);for(let b=0;b<e;b++){let R=b*m,T=r===0?0:n[C+(b>>>2)]>>>((b&3)<<1)&3;if(T===2)continue;if(T===3){o.set(n.subarray(h,h+m),R),h+=m;continue}let M=h;h+=w;for(let x=0;x<g;x++){let y=n[M+(x>>>2)]>>>((x&3)<<1)&3,A=d[r===0?0:T+1][y],E=R+(x<<4);if(A!==0)if(A===1){let I=h;h+=2;for(let L=0;L<16;L++){let z=L&7,D=n[I+(L>>>3)]>>>z&1;D===1&&(D=n[h++]),o[E+L]=D}}else if(A===2){let I=h;h+=4;for(let L=0;L<16;L++){let z=6-((L&3)<<1),D=n[I+(L>>>2)]>>>z&3;D===3&&(D=n[h++]),o[E+L]=D}}else if(A===4){let I=h;h+=8;for(let L=0;L<16;L++){let z=4-((L&1)<<2),D=n[I+(L>>>1)]>>>z&15;D===15&&(D=n[h++]),o[E+L]=D}}else o.set(n.subarray(h,h+16),E),h+=16}}for(let b=0;b<m;b++){let R=_+b;for(let T=0;T<e;T+=4){let M=r===0?0:u[T>>>2]&3;if(An(M!==3),M===0)for(let x=T;x<T+4;x++){let y=ql(o[x*m+b]),A=f[x]+y&255,E=R*e+x;i[E]=f[x]=A}else if(M===1)for(let x=T;x<T+4;x+=2){let y=ql(o[x*m+b]+(o[(x+1)*m+b]<<8)),A=f[x]+(f[x+1]<<8);A=A+y&65535;let E=R*e+x;i[E]=f[x]=A&255,i[E+1]=f[x+1]=A>>>8}else if(M===2){let x=T,y=o[x*m+b]+(o[(x+1)*m+b]<<8)+(o[(x+2)*m+b]<<16)+(o[(x+3)*m+b]<<24),A=f[x]+(f[x+1]<<8)+(f[x+2]<<16)+(f[x+3]<<24),E=u[T>>>2]>>>4;A=A^(y>>>E|y<<32-E);let I=R*e+x;i[I]=f[x]=A&255,i[I+1]=f[x+1]=A>>>8&255,i[I+2]=f[x+2]=A>>>16&255,i[I+3]=f[x+3]=A>>>24}}}}let p=Math.max(l,r===0?32:24);if(An(h==n.length-p),s==="OCTAHEDRAL"){An(e===4||e===8);let _=new(e===4?Int8Array:Int16Array)(i.buffer,i.byteOffset,t*4),m=e===4?127:32767;for(let g=0;g<t*4;g+=4){let w=_[g+0],C=_[g+1],b=_[g+2];w/=b,C/=b;let R=1-Math.abs(w)-Math.abs(C),T=Math.max(-R,0);w-=w>=0?T:-T,C-=C>=0?T:-T;let M=m/Math.sqrt(w*w+C*C+R*R);_[g+0]=Math.round(w*M),_[g+1]=Math.round(C*M),_[g+2]=Math.round(R*M)}}else if(s==="QUATERNION"){An(e===8);let _=new Int16Array(i.buffer,i.byteOffset,t*4);for(let m=0;m<t*4;m+=4){let g=_[m+3],w=g&3,C=Math.SQRT1_2/(g|3),b=_[m+0]*C,R=_[m+1]*C,T=_[m+2]*C,M=Math.sqrt(Math.max(0,1-b*b-R*R-T*T));_[m+(w+1)%4]=Math.round(b*32767),_[m+(w+2)%4]=Math.round(R*32767),_[m+(w+3)%4]=Math.round(T*32767),_[m+(w+0)%4]=Math.round(M*32767)}}else if(s==="EXPONENTIAL"){An((e&3)===0);let _=new Uint32Array(1),m=new Float32Array(_.buffer),g=new Int32Array(i.buffer,i.byteOffset,t*(e/4)),w=new Float32Array(i.buffer,i.byteOffset,t*(e/4));for(let C=0;C<t*(e/4);C++){let b=g[C],R=b>>24,T=b<<8>>8;_[0]=R+127<<23,w[C]=m[0]*T}}else if(s==="COLOR"){An(e===4||e===8);let _=(1<<e*2)-1,m=new(e===4?Uint8Array:Uint16Array)(i.buffer,i.byteOffset,t*4),g=new(e===4?Int8Array:Int16Array)(i.buffer,i.byteOffset,t*4);for(let w=0;w<t*4;w+=4){let C=m[w+0],b=g[w+1],R=g[w+2],T=m[w+3],x=(1<<31-Math.clz32(T)+1)-1,y=C+b-R,A=C+R,E=C-b-R,I=T&x>>1;I=I<<1|I&1;let L=_/x;m[w+0]=Math.round(y*L),m[w+1]=Math.round(A*L),m[w+2]=Math.round(E*L),m[w+3]=Math.round(I*L)}}};function Cs(i,t){return i[i.offset-1-t&i.length-1]}function Fe(i,t){let e=i.offset;i[e]=t,i.offset=e+1&i.length-1}ln.decodeIndexBuffer=(i,t,e,n)=>{An(n[0]===225),An(t%3===0),An(e===2||e===4);let s;e===2?s=new Uint16Array(i.buffer):s=new Uint32Array(i.buffer);let r=t/3,a=1,o=a+r,l=n.length-16;function c(){let m=0;for(let g=0;;g+=7){let w=n[o++];if(m|=(w&127)<<g,w<128)return m}}let f=0,u=0,h=new Uint32Array(32),d=new Uint32Array(16);h.offset=0,d.offset=0;function p(m){return u+=ql(m)}let _=0;for(let m=0;m<r;m++){let g=n[a++],w=g>>>4,C=g&15;if(w<15){let b=Cs(h,(w<<1)+0),R=Cs(h,(w<<1)+1),T=-1;if(C===0)T=f++,Fe(d,T);else if(C<13)T=Cs(d,C);else if(C===13)T=--u,Fe(d,T);else if(C===14)T=++u,Fe(d,T);else if(C===15){let M=c();T=p(M),Fe(d,T)}Fe(h,R),Fe(h,T),Fe(h,T),Fe(h,b),s[_++]=b,s[_++]=R,s[_++]=T}else{let b=-1,R=-1,T=-1;if(C<14){let M=n[l+C],x=M>>>4,y=M&15;b=f++,x===0?R=f++:R=Cs(d,x-1),y===0?T=f++:T=Cs(d,y-1),Fe(d,b),x===0&&Fe(d,R),y===0&&Fe(d,T)}else{let M=n[o++];M===0&&(f=0);let x=M>>>4,y=M&15;C===14?b=f++:b=p(c()),x===0?R=f++:x===15?R=p(c()):R=Cs(d,x-1),y===0?T=f++:y===15?T=p(c()):T=Cs(d,y-1),Fe(d,b),(x===0||x===15)&&Fe(d,R),(y===0||y===15)&&Fe(d,T)}Fe(h,b),Fe(h,R),Fe(h,R),Fe(h,T),Fe(h,T),Fe(h,b),s[_++]=b,s[_++]=R,s[_++]=T}}};ln.decodeIndexSequence=(i,t,e,n)=>{An(n[0]===209),An(e===2||e===4);let s;e===2?s=new Uint16Array(i.buffer):s=new Uint32Array(i.buffer);let r=1;function a(){let l=0;for(let c=0;;c+=7){let f=n[r++];if(l|=(f&127)<<c,f<128)return l}}let o=new Uint32Array(2);for(let l=0;l<t;l++){let c=a(),f=c&1,u=ql(c>>>1);s[l]=o[f]+=u}};ln.decodeGltfBuffer=(i,t,e,n,s,r)=>{let a={ATTRIBUTES:ln.decodeVertexBuffer,TRIANGLES:ln.decodeIndexBuffer,INDICES:ln.decodeIndexSequence};An(a[s]!==void 0),a[s](i,t,e,n,r)};ln.decodeGltfBufferAsync=(i,t,e,n,s)=>{let r=new Uint8Array(i*t);return ln.decodeGltfBuffer(r,i,t,e,n,s),Promise.resolve(r)};async function Yl(i){let t=new URL("models/"+i+".json",document.baseURI).href,e;for(let r=0;;r++){try{if(e=await fetch(t),e.ok)break}catch(a){if(r>=2)throw a}if(r>=2)throw new Error("\uC790\uB8CC\uB97C \uBD88\uB7EC\uC624\uC9C0 \uBABB\uD588\uC5B4\uC694: "+i);await new Promise(a=>setTimeout(a,700*(r+1)))}let n=atob((await e.json())[0]),s=new Uint8Array(n.length);for(let r=0;r<n.length;r++)s[r]=n.charCodeAt(r);return s}var Mi=i=>new Ht(i),ji={tropic:{sky:"#8fd6d0",far:"#d8f0c0",g:"#6fb04a",g2:"#2f7a45",kind:"tree",props:["banana","cacao"]},arid:{sky:"#a9d8e6",far:"#fbe3b4",g:"#e9bd78",g2:"#cf8a48",kind:"dune",props:["cactus","datepalm"]},temperate:{sky:"#a6d6f0",far:"#fdeef0",g:"#9cc863",g2:"#6ca55a",kind:"hill",props:["oak","rice"]},taiga:{sky:"#a3c4cf",far:"#e6eee6",g:"#96a670",g2:"#3d6a5c",kind:"pine",props:["spruce","birch"]},polar:{sky:"#8fc0e4",far:"#e4f3fb",g:"#e6f0f7",g2:"#a2c8e2",kind:"ice",props:["cottongrass","arcticpoppy"]},alpine:{sky:"#86a8e0",far:"#e6e0f6",g:"#b3b26a",g2:"#7a6aa8",kind:"peak",props:["quinoa","edelweiss"]}},gv={heat:["#ffcf7a","#ffe9b0",1.12,"#ffdca0"],cold:["#a9bccb","#e9f0f4",.92,"#dfeaf6"],rain:["#62788c","#a9b8c0",.74,"#c8d8e6"],dry:["#d9a458","#f3d08c",.98,"#ffdba0"]},Td={},Ad={};async function Rs(i){return Td[i]||=(async()=>{let t=await Yl(i),e=new DataView(t.buffer).getUint32(0,!0),n=JSON.parse(new TextDecoder().decode(t.subarray(4,4+e))),s=4+e;await ln.ready;for(let[r,a,o,l,c,f,u]of n)Ad[r]={v:a,ix:o,ext:l,h:c,a:t.subarray(s,s+f),b:t.subarray(s+f,s+f+u),g:null},s+=f+u})().catch(t=>{throw delete Td[i],t})}var xv=new Float32Array(256).map((i,t)=>Math.pow(t/255,2.2));function Ta(i){let t=Ad[i];if(!t)return null;if(t.g)return t.g;let e=new Uint8Array(t.v*16);ln.decodeVertexBuffer(e,t.v,16,t.a);let n=new Uint8Array(t.ix*4);ln.decodeIndexBuffer(n,t.ix,4,t.b);let s=new Int16Array(e.buffer),r=new Int8Array(e.buffer),a=new Float32Array(t.v*3),o=new Float32Array(t.v*3),l=new Float32Array(t.v*3);for(let f=0;f<t.v;f++)for(let u=0;u<3;u++)a[f*3+u]=s[f*8+u]/32767,o[f*3+u]=r[f*16+8+u]/127,l[f*3+u]=xv[e[f*16+12+u]];let c=new Be;return c.setAttribute("position",new Oe(a,3)),c.setAttribute("normal",new Oe(o,3)),c.setAttribute("color",new Oe(l,3)),c.setIndex(new Oe(t.v<65536?new Uint16Array(new Uint32Array(n.buffer)):new Uint32Array(n.buffer),1)),c.computeBoundingSphere(),c.userData={h:t.h,ext:t.ext},t.a=t.b=null,t.g=c}var _v={strawhat:"w_strawhat",mittens:"w_mittens",valenki:"w_valenki"},vv=[0,.92,1.06,1.24,1.42],Zl=i=>1-Math.pow(1-i,3);var Jl=class{constructor(t,e={}){this.cv=t,this.q=e.quality??2,this.auto=e.auto!==!1,this.still=!!e.still;let n=this.r=new Wl({canvas:t,antialias:this.q>0,powerPreference:"high-performance",alpha:!1});n.outputColorSpace=tn,n.shadowMap.enabled=!0,n.shadowMap.type=ws,n.shadowMap.autoUpdate=!1,this.sc=new vs,this.cam=new $e(30,1.6,1,60),this.sc.fog=new _s("#ffffff",22,46),this.hemi=new Ms("#dcecff","#a89878",1.75),this.key=new Ss("#fff0d8",2.5),this.key.position.set(-6,11,6),this.key.castShadow=!0,this.key.shadow.mapSize.set(1024,1024),this.key.shadow.radius=3,this.key.shadow.bias=-.0012,this.key.shadow.normalBias=.02,this.sc.add(this.hemi,this.key,this.key.target),this.mat=new Dn({vertexColors:!0}),this.froz=new Dn({vertexColors:!0,color:"#a8d8ff",emissive:"#3f86b8",emissiveIntensity:.35}),this.units=new Map,this.heroes=[null,null],this.houses=[null,null],this.tw=new Set,this.env=new gn,this.sc.add(this.env),this.t=0,this.dirty=!0,this.shadow=!0,this.w=null,this.sky={a:Mi("#8fd6d0"),b:Mi("#d8f0c0"),k:1,kc:Mi("#fff0d8")},this.baseG=new Hi(.46,.5,.1,28),this.ringG=new oa(.5,.62,36),this.ringG.rotateX(-Math.PI/2),this.ray=new da,this.fps=[],this.last=0,this.portrait=!1,this.running=!1,this.onframe=null,this.makeFx()}dispose(){this.running=!1,this.r.dispose()}async load(t){let e=new Set(["common",...t]);await Promise.all([...e].map(Rs))}layout(t,e){this.W=t,this.H=e;let n=Math.min(window.devicePixelRatio||1,this.q>=2?1.5:this.q===1?1:.75),s=[7e5,13e5,24e5][this.q],r=Math.min(n,Math.sqrt(s/(t*e)));this.r.setPixelRatio(r),this.r.setSize(t,e,!1);let a=t/e;if(this.portrait=a<.85,this.cam.aspect=a,this.portrait)this.cam.fov=34,this.look(0,15.6,11.8,0,0,.85);else{this.cam.fov=31;let c=Math.max(1,1.66/a);this.look(0,8.3*c,11.2*c,0,0,.1)}this.cam.updateProjectionMatrix();let o=this.portrait?6:8,l=this.key.shadow.camera;l.left=-o,l.right=o,l.top=6,l.bottom=-6,l.near=2,l.far=28,l.updateProjectionMatrix(),this.place(),this.dirty=!0}look(t,e,n,s,r,a){this.cam.position.set(t,e,n),this.cam.lookAt(s,r,a),this.camBase=this.cam.position.clone(),this.camT=[s,r,a]}slot(t,e,n){let s=this.portrait?Math.min(.98,3.95/Math.max(n,1)):Math.min(1.55,8.4/Math.max(n,1));return new N((e-(n-1)/2)*s,0,t===0?this.portrait?1.35:1.45:this.portrait?-1.25:-1.45)}heroPos(t){return this.portrait?new N(t===0?-1.45:1.75,0,t===0?2.95:-3.55):new N(t===0?-4.75:-5.15,0,t===0?2:-1.75)}housePos(t){return this.portrait?new N(t===0?.1:-1.35,0,t===0?2.95:-3.4):new N(t===0?4.75:5.6,0,t===0?2.75:-1.9)}scene(t,e){this.env.clear(),this.climA=t,this.climB=e;let n=ji[t],s=ji[e],r=document.createElement("canvas");r.width=r.height=512;let a=r.getContext("2d");a.fillStyle=s.g,a.fillRect(0,0,512,512),a.fillStyle=n.g,a.beginPath(),a.moveTo(0,512),a.lineTo(0,262);for(let p=0;p<=32;p++)a.lineTo(p*16,256+Math.sin(p*.7)*5+Math.sin(p*1.9)*2);a.lineTo(512,512),a.fill();let o=(p=>()=>(p=Math.imul(p^p>>>15,2246822519)+1013904223|0,(p>>>0)%1e3/1e3))(77);for(let p=0;p<260;p++){let _=o()*512,m=_>256?n:s;a.globalAlpha=.13,a.fillStyle=o()>.5?m.g2:"#ffffff",a.beginPath(),a.ellipse(o()*512,_,6+o()*22,3+o()*8,0,0,7),a.fill()}a.globalAlpha=1,a.lineCap="round";let l=(p,_)=>{a.strokeStyle=_,a.lineWidth=p,a.beginPath();for(let m=-1;m<=33;m++)a.lineTo(m*16,256+Math.sin(m*.7)*5+Math.sin(m*1.9)*2);a.stroke()};l(15,"rgba(90,60,40,.28)"),l(11,"#5fb4d2"),l(5,"#8fd2e6");let c=new cr(r);c.colorSpace=tn,c.anisotropy=4;let f=new xe(new Gi(26,26),this.gm=new Dn({map:c}));f.rotation.x=-Math.PI/2,f.receiveShadow=!0,this.env.add(f);let u=new xe(new Gi(90,40),new vi({color:s.g2,fog:!0}));u.rotation.x=-Math.PI/2,u.position.set(0,-.02,-20),this.env.add(u);for(let p=0;p<3;p++){let _=new fr,m=34,g=120;_.moveTo(-m,-1);for(let b=0;b<=g;b++){let R=b/g;_.lineTo(-m+2*m*R,this.ridge(s.kind,R*9+p*3.7,p)*(2.7-p*.62))}_.lineTo(m,-1);let w=Mi(s.far).lerp(Mi(s.g2),.32+p*.3),C=new xe(new la(_),new vi({color:w,fog:!1}));C.position.set(0,-.1,-8.4+p*1.1),this.env.add(C)}let h=(p,_,m,g,w)=>{let C=Ta(p);if(!C)return;let b=new xe(C,this.mat);b.scale.setScalar(g),b.position.set(_,0,m),b.rotation.y=w,b.castShadow=!0,this.env.add(b)};(this.portrait?[[-3.6,-4.9,1.7],[3.7,-5.2,1.9],[0,-5.6,1.5]]:[[-7.6,-4.3,2.3],[7.4,-4.5,2.3],[-4.6,-5.1,1.9],[4.4,-5.3,1.8],[-1.6,-5.5,1.5],[1.9,-5.4,1.6],[-8.2,-1.6,1.7],[8.3,-1.4,1.6]]).forEach(([p,_,m],g)=>h(s.props[g%2],p,_,m,g*1.3)),this.portrait||[[-7,3.1,1.6],[7.2,1,1.5]].forEach(([p,_,m],g)=>h(n.props[g%2],p,_,m,g*2+.4)),this.setSky(this.w,0),this.dirty=this.shadow=!0}ridge(t,e,n){let s=l=>Math.sin(l*1.7)*.5+Math.sin(l*3.1+1.3)*.3+Math.sin(l*5.3+.7)*.2,r=l=>{let c=Math.sin(l*127.1+n*31.7)*43758.5453;return c-Math.floor(c)},a=Math.floor(e),o=e-a;if(t==="tree"){let l=e*(2.2-n*.4),c=Math.floor(l),f=l-c;return .5+.28*r(c)+.42*Math.sqrt(Math.max(0,1-(f*2-1)**2))}if(t==="pine"){let l=e*(3.4-n*.7),c=Math.floor(l),f=l-c;return .45+(.45+.7*r(c))*(1-Math.abs(f*2-1))}if(t==="peak")return .3+(1.5-n*.4)*(.5+.5*r(a))*(1-Math.abs(o*2-1))+.06*s(e*6);if(t==="ice"){let l=.3+.4*r(a);return .3+(.35+.6*r(a+3))*(o<l?.4+.6*o/l:.4+.6*(1-o)/(1-l))}return t==="dune"?.55+.28*s(e*.7):.6+.3*s(e*.8)}setSky(t,e=900){this.w=t;let n=ji[this.climB||"temperate"],s=t?gv[t]:[n.sky,n.far,1,"#fff0d8"],r={a:this.sky.a.clone(),b:this.sky.b.clone(),k:this.sky.k,kc:this.sky.kc.clone()},a=Mi(s[0]),o=Mi(s[1]),l=Mi(s[3]),c=f=>{this.sky.a.lerpColors(r.a,a,f),this.sky.b.lerpColors(r.b,o,f),this.sky.k=r.k+(s[2]-r.k)*f,this.sky.kc.lerpColors(r.kc,l,f),this.sc.background=this.sky.a.clone().lerp(this.sky.b,.35),this.sc.fog.color.copy(this.sky.b),this.key.intensity=2.5*this.sky.k,this.hemi.intensity=1.75*(.4+.6*this.sky.k),this.key.color.copy(this.sky.kc),this.dirty=!0};this.wx.visible=!!t,t&&this.fxFor(t),e?this.tween(e,c):c(1)}makeFx(){let t=this.fxN=[140,260,420][this.q],e=new Be;this.fxP=new Float32Array(t*3),this.fxV=new Float32Array(t*3);for(let s=0;s<t;s++)this.fxP[s*3]=Math.random()*22-11,this.fxP[s*3+1]=Math.random()*9,this.fxP[s*3+2]=Math.random()*13-7;e.setAttribute("position",new Oe(this.fxP,3));let n=this.wxM=new lr({size:.1,transparent:!0,depthWrite:!1,opacity:.9});this.wx=new Zr(e,n),this.wx.frustumCulled=!1,this.wx.visible=!1,this.sc.add(this.wx)}fxFor(t){let e=document.createElement("canvas");e.width=e.height=32;let n=e.getContext("2d");n.fillStyle="#fff",t==="rain"?(n.lineWidth=3,n.strokeStyle="#fff",n.beginPath(),n.moveTo(20,1),n.lineTo(12,31),n.stroke()):t==="dry"?(n.beginPath(),n.ellipse(16,16,14,4,0,0,7),n.fill()):(n.beginPath(),n.arc(16,16,t==="heat"?9:12,0,7),n.fill()),this.wxM.map?.dispose(),this.wxM.map=new cr(e);let s={rain:[.34,"#cfe8f6",.8],cold:[.13,"#ffffff",.95],heat:[.09,"#fff2b0",.75],dry:[.24,"#e6b060",.6]}[t];this.wxM.size=s[0],this.wxM.color.set(s[1]),this.wxM.opacity=s[2],this.wxM.needsUpdate=!0}fig(t,e){let n=Ta(t),s=new xe(n||new ca(.3),this.mat);s.castShadow=!0;let r=n?n.userData.h:1,a=e*(r<.55||r>.97?1.12:1);return s.scale.setScalar(a),s.userData.s=a,s.userData.top=r*a,s}addUnit(t,e,n,s){let r=j[e],a=new gn,o=this.fig(e,vv[r.t==="animal"?r.size:r.big?3:1]);o.position.y=.1,o.rotation.y=n===0?.62:-.42;let l=Mi(Nt[r.c]?Nt[r.c].color:"#9aa6ad"),c=new xe(this.baseG,new Dn({color:l}));c.position.y=.05,c.receiveShadow=c.castShadow=!0;let f=new xe(this.ringG,new vi({color:"#ffffff",transparent:!0,opacity:0,depthWrite:!1}));return f.position.y=.03,a.add(c,o,f),a.userData={u:t,id:e,side:n,f:o,b:c,r:f,ph:Math.random()*6,top:o.userData.top+.1,dead:!1},a.scale.setScalar(this.portrait?.7:1),this.sc.add(a),this.units.set(t,a),a.position.copy(this.slot(n,0,1)),a.userData.fresh=!0,s&&(o.position.y=3,o.visible=!0,this.tween(330,u=>{o.position.y=.1+2.9*(1-u*u),this.shadow=!0}).then(()=>this.squash(a))),a}squash(t){let e=t.userData.f,n=e.userData.s;return this.tween(260,s=>{let r=Math.sin(s*Math.PI)*(1-s)*.5;e.scale.set(n*(1+r),n*(1-r),n*(1+r))})}order(t,e,n=-1){let s=e.length+(n>=0?1:0);e.forEach((r,a)=>{let o=this.units.get(r);if(!o)return;let l=this.slot(t,n>=0&&a>=n?a+1:a,s);if(o.userData.home=l,o.userData.fresh)o.position.copy(l),o.userData.fresh=!1,this.shadow=!0;else if(o.position.distanceTo(l)>.01){let c=o.position.clone();this.tween(240,f=>{o.position.lerpVectors(c,l,Zl(f)),this.shadow=!0})}}),this.dirty=!0}async die(t){let e=this.units.get(t);!e||e.userData.dead||(e.userData.dead=!0,await this.tween(300,n=>{e.rotation.z=n*1.3,e.position.y=-n*.5,e.scale.setScalar((this.portrait?.7:1)*(1-n*.9)),this.shadow=!0}),this.sc.remove(e),this.units.delete(t),this.shadow=this.dirty=!0)}async attack(t,e,n,s){let r=this.units.get(t);if(!r){n?.();return}let a=r.position.clone(),o=e.clone().sub(a),l=a.clone().add(o.multiplyScalar(Math.max(0,1-(s?.5:.72)/Math.max(o.length(),.01)))),c=r.userData.f,f=c.rotation.y,h=Math.atan2(e.x-a.x,e.z-a.z)-f;h=Math.atan2(Math.sin(h),Math.cos(h)),await this.tween(150,d=>{c.rotation.y=f+h*d,r.position.y=Math.sin(d*Math.PI/2)*.28,this.shadow=!0}),await this.tween(150,d=>{r.position.lerpVectors(a,l,d*d),r.position.y=.28*(1-d),this.shadow=!0}),n?.(),await this.tween(260,d=>{r.position.lerpVectors(l,r.userData.home||a,Zl(d)),c.rotation.y=f+h*(1-d),this.shadow=!0})}shake(t,e=1){let n=this.units.get(t);if(!n||this.still)return;let s=n.userData.f;this.tween(240,r=>{s.position.x=Math.sin(r*26)*.07*e*(1-r)})}shakeCam(t=.1){this.still||!this.camBase||this.tween(220,e=>{this.cam.position.x=this.camBase.x+Math.sin(e*34)*t*(1-e)})}hop(t){let e=this.units.get(t);if(!e)return;let n=e.userData.f;this.tween(260,s=>{n.position.y=.1+Math.sin(s*Math.PI)*.22})}freeze(t,e){let n=this.units.get(t);n&&(n.userData.f.material=e?this.froz:this.mat,this.dirty=!0)}ring(t,e){let n=this.units.get(t);if(!n)return;let s=n.userData.r.material;e&&s.color.set(e),s.opacity=e?1:0,this.dirty=!0}hero(t,e,n){let s=this.heroes[t],r=e?_v[e]||e:"hero"+t,a=this.fig(r,this.portrait?1.5:1.75);s&&this.sc.remove(s),a.position.copy(this.heroPos(t)),a.rotation.y=this.portrait?0:.5,this.sc.add(a),this.heroes[t]=a;let o=a.userData.s;n||this.tween(420,l=>{a.rotation.y=(this.portrait?0:.5)+(1-Zl(l))*6.28;let c=1+Math.sin(l*Math.PI)*.12;a.scale.setScalar(o*c),this.shadow=!0}),this.dirty=this.shadow=!0}house(t,e){let n=this.houses[t];if(n&&this.sc.remove(n),this.houses[t]=null,e){let s=this.fig(e,this.portrait?1.45:t===0?1.8:2.1);s.position.copy(this.housePos(t)),s.rotation.y=-.45,this.sc.add(s),this.houses[t]=s;let r=s.userData.s;this.tween(420,a=>{let o=Zl(a);s.scale.set(r*(.6+.4*o),r*o*(1+Math.sin(a*Math.PI)*.15),r*(.6+.4*o)),this.shadow=!0})}this.dirty=this.shadow=!0}place(){for(let e of[0,1])this.heroes[e]?.position.copy(this.heroPos(e)),this.houses[e]?.position.copy(this.housePos(e));let t=[[],[]];for(let[e,n]of this.units)t[n.userData.side].push([n.userData.home?.x??0,e]);t.forEach((e,n)=>{e.sort((s,r)=>s[0]-r[0]),e.forEach(([,s],r)=>{let a=this.units.get(s);a.scale.setScalar(this.portrait?.7:1);let o=this.slot(n,r,e.length);a.position.copy(o),a.userData.home=o})}),this.shadow=!0}reset(){for(let[,t]of this.units)this.sc.remove(t);this.units.clear();for(let t of[0,1])this.heroes[t]&&this.sc.remove(this.heroes[t]),this.houses[t]&&this.sc.remove(this.houses[t]),this.heroes[t]=this.houses[t]=null;this.tw.clear(),this.dirty=this.shadow=!0}proj(t){let e=t.clone().project(this.cam);return{x:(e.x+1)/2*this.W,y:(1-e.y)/2*this.H}}at(t){if(typeof t=="string")return this.heroPos(+t[1]);let e=this.units.get(t);return e?e.position.clone():null}screen(t,e=.5){let n=this.at(t);return n?(n.y+=typeof t=="string"?this.portrait?.8:1:this.units.get(t).userData.top*e*(this.portrait?.7:1),this.proj(n)):null}pick(t,e){let n=new bt(t/this.W*2-1,1-e/this.H*2);this.ray.setFromCamera(n,this.cam);let s=null,r=1e9;for(let[a,o]of this.units){if(o.userData.dead)continue;let l=this.screen(a,.45),c=this.screen(a,0),f=this.portrait?30:Math.max(34,Math.abs(c.y-l.y)*1.5),u=Math.hypot(l.x-t,(l.y-e)*.8);u<f&&u<r&&(r=u,s=a)}if(s!==null)return s;for(let a of[0,1]){let o=this.screen("h"+a);if(Math.abs(o.x-t)<(this.portrait?42:62)&&Math.abs(o.y-e)<(this.portrait?58:92))return"h"+a}for(let a of[0,1])if(this.houses[a]){let o=this.housePos(a);o.y=.7;let l=this.proj(o);if(Math.hypot(l.x-t,l.y-e)<(this.portrait?44:74))return"b"+a}return null}overMine(t){return t<this.proj(new N(0,0,this.portrait?2.3:2.9)).y&&t>this.proj(new N(0,0,-4)).y}indexAt(t,e){for(let n=0;n<e;n++)if(t<this.proj(this.slot(0,n,e)).x)return n;return e}tween(t,e){return new Promise(n=>{let s={t:0,ms:this.still?Math.min(t,90):t,f:e,res:n};this.tw.add(s),this.dirty=!0,this.running||(this.tw.delete(s),e(1),n())})}start(){if(this.running)return;this.running=!0,this.last=performance.now();let t=e=>{this.running&&(requestAnimationFrame(t),this.frame(e))};requestAnimationFrame(t)}stop(){this.running=!1;for(let t of this.tw)t.f(1),t.res();this.tw.clear()}frame(t){let e=Math.min(60,t-this.last);this.last=t,this.t+=e/1e3;let n=this.tw.size>0;for(let r of[...this.tw]){r.t+=e*(this.speed||1);let a=Math.min(1,r.t/r.ms);r.f(a),a>=1&&(this.tw.delete(r),r.res())}let s=!this.still&&this.q>0;if(s)for(let[,r]of this.units){let a=r.userData,o=a.f.userData.s;this.tw.size||(a.f.scale.y=o*(1+Math.sin(this.t*2.1+a.ph)*.014))}if(this.wx.visible){let r=this.fxP,a=this.w,o=this.fxN,l=e/1e3;for(let c=0;c<o;c++){let f=c*3,u=c%7/7;a==="rain"?(r[f+1]-=(11+u*4)*l,r[f]-=2.4*l):a==="cold"?(r[f+1]-=(1+u)*l,r[f]+=Math.sin(this.t+c)*.5*l-.4*l):a==="heat"?(r[f+1]+=(.5+u*.6)*l,r[f]+=Math.sin(this.t*1.4+c)*.25*l):(r[f]+=(6+u*4)*l,r[f+1]+=Math.sin(this.t*3+c)*.6*l),r[f+1]<0&&(r[f+1]=9),r[f+1]>9&&(r[f+1]=0),r[f]<-11&&(r[f]=11),r[f]>11&&(r[f]=-11)}this.wx.geometry.attributes.position.needsUpdate=!0}this.onframe&&this.onframe(e),(this.dirty||n||s||this.wx.visible||this.alt&&(this.alt.moved||Math.abs(this.alt.to-this.alt.ang)>5e-4))&&(this.alt&&this.alt.update(e),this.shadow&&(this.r.shadowMap.needsUpdate=!0,this.shadow=!1),this.r.render(this.alt?this.alt.sc:this.sc,this.alt?this.alt.cam:this.cam),this.dirty=!1,this.measure(e))}measure(t){if(!this.auto||document.hidden)return;let e=this.fps;if(e.push(t),e.length<90)return;e.sort((s,r)=>s-r);let n=e[45];e.length=0,n>36&&this.q>0&&(this.q--,this.layout(this.W,this.H),this.q===0&&(this.r.shadowMap.enabled=!1,this.mat.needsUpdate=this.froz.needsUpdate=!0,this.gm&&(this.gm.needsUpdate=!0)),this.onquality?.(this.q))}};var Le=Object.keys(Nt),yv={tropic:[["stilt",-.62,-.5,1.35,.4],["banana",.75,-.62,1.25,0],["elephant",.5,.32,1.15,-.5],["toucan",-.35,.75,.55,.6],["aodai",-.95,.35,.8,.4]],arid:[["ger",-.55,-.5,1.25,.3],["camel",.55,.1,1.25,-.5],["cactus",1.05,-.6,.95,0],["fennec",-.2,.85,.6,.5],["thobe",-.95,.4,.8,.4]],temperate:[["hanok",-.4,-.5,1.5,.25],["oak",.95,-.45,1.15,0],["panda",.55,.5,.85,-.4],["redfox",-.15,.85,.62,.5],["hanbok",-.95,.4,.8,.4]],taiga:[["izba",-.5,-.5,1.3,.35],["spruce",.95,-.6,1.4,0],["tiger",.45,.4,1.05,-.5],["beaver",-.3,.85,.5,.4],["ushanka",-.95,.4,.8,.4]],polar:[["igloo",-.55,-.5,1.3,.35],["polarbear",.55,.15,1.15,-.5],["penguin",-.15,.82,.72,.3],["arctictern",.8,-.75,.8,.6],["anorak",-.95,.38,.8,.4]],alpine:[["stonehouse",-.5,-.5,1.4,.35],["llama",.55,.25,1.05,-.5],["condor",.95,-.7,1.05,0],["pika",-.2,.88,.45,.4],["poncho",-.95,.38,.8,.4]]},Kl=class{constructor(t){this.b=t,this.sc=new vs,this.cam=new $e(30,1.6,.5,60),this.sc.add(new Ms("#e6f2ff","#a89878",1.9));let e=new Ss("#fff0d8",2.6);e.position.set(-4,8,9),e.castShadow=!0,e.shadow.mapSize.set(1024,1024);let n=e.shadow.camera;n.left=-5,n.right=5,n.top=4,n.bottom=-4,n.near=1,n.far=24,e.target.position.set(0,0,2.4),e.shadow.bias=-.0012,e.shadow.normalBias=.02,this.sc.add(e,e.target),this.ring=new gn,this.sc.add(this.ring),this.isl={},this.R=3.7,this.ang=0,this.to=0,this.sel=0,this.sky=new Ht("#8fd6d0"),this.skyTo=new Ht("#8fd6d0"),this.ped=new gn,this.ped.visible=!1,this.sc.add(this.ped),this.mode="ring",this.moved=!0,this.pr=0,this.cam2={x:0,y:3.1,z:10.4,ty:.62},Le.forEach((s,r)=>{let a=this.island(ji[s].g,Nt[s].dark);a.position.set(Math.sin(r*Math.PI/3)*this.R,0,Math.cos(r*Math.PI/3)*this.R),this.ring.add(a),this.isl[s]=a}),this.floor=new xe(new jr(40,40),new Dn({color:"#4a9fc0"})),this.floor.rotation.x=-Math.PI/2,this.floor.position.y=-.42,this.sc.add(this.floor),this.sc.fog=new _s("#8fd6d0",10,26)}island(t,e){let n=new gn,s=new xe(new Hi(1.62,1.5,.34,44),new Dn({color:t})),r=new xe(new Hi(1.5,1.34,.3,44),new Dn({color:e}));return s.position.y=-.17,r.position.y=-.42,s.receiveShadow=!0,n.add(s,r),n}async fill(t){let e=[...Le.slice(t),...Le.slice(0,t)];for(let n of e){try{await Rs(n)}catch{continue}if(!this.isl[n].userData.full){this.isl[n].userData.full=!0;for(let[s,r,a,o,l]of yv[n]){let c=Ta(s);if(!c)continue;let f=new xe(c,this.b.mat);f.scale.setScalar(o),f.position.set(r,s==="arctictern"?.9:0,a),f.rotation.y=l,f.castShadow=!0,f.userData={s:o,ph:Math.random()*6,fig:!0},this.isl[n].add(f)}this.moved=!0,this.b.dirty=!0,await new Promise(s=>setTimeout(s,30))}}}select(t,e){this.sel=(t+6)%6;let s=-this.sel*Math.PI/3-this.ang;s=Math.atan2(Math.sin(s),Math.cos(s)),this.to=this.ang+s,e&&(this.ang=this.to),this.skyTo.set(ji[Le[this.sel]].sky),e&&this.sky.copy(this.skyTo),this.moved=!0,this.b.dirty=!0}layout(t,e,n=0){let s=t/e;this.cam.aspect=s;let r=s<.85;this.cam2=r?{x:0,y:4.2,z:14.6,ty:this.mode==="ped"?-.9:-.1}:{x:0,y:3.1,z:10.6,ty:(this.mode==="ped",.5)},!r&&s<1.45&&(this.cam2.z+=(1.45-s)*5),this.cam.setViewOffset(t,e,r?0:n*t,0,t,e),this.cam.position.set(this.cam2.x,this.cam2.y,this.cam2.z),this.cam.lookAt(0,this.cam2.ty,this.R-.4),this.cam.updateProjectionMatrix(),this.moved=!0}async pedestal(t){this.mode="ped",this.ring.visible=!1,this.ped.visible=!0,this.ped.clear();let e=j[t],n=Nt[e.c]?e.c:"temperate",s=ji[n],r=this.island(e.c==="common"||e.c==="token"?"#c9bd98":s.g,(Nt[e.c]||Fs).dark);r.position.set(0,0,this.R),this.ped.add(r),this.skyTo.set(e.c==="common"?"#a8c4cc":s.sky),this.moved=this.b.dirty=!0;let a=this.tk={};if(await Rs(e.c==="token"?"common":e.c),this.tk!==a)return;let o=Ta({strawhat:"w_strawhat",mittens:"w_mittens",valenki:"w_valenki"}[t]||t);if(!o)return;let l=new xe(o,this.b.mat),c=e.t==="house"?2.5:2.1;l.scale.setScalar(c),l.castShadow=!0,l.rotation.y=.5,r.add(l),this.pm=l,this.pr=.5,this.moved=!0,this.b.tween(380,f=>{let u=1-(1-f)**3;l.scale.setScalar(c*(.7+.3*u)),l.position.y=Math.sin(f*Math.PI)*.25,this.moved=!0})}wheel(){this.mode="ring",this.ring.visible=!0,this.ped.visible=!1,this.tk=null,this.pm=null,this.skyTo.set(ji[Le[this.sel]].sky),this.moved=this.b.dirty=!0}drag(t){this.mode==="ped"?this.pm&&(this.pm.rotation.y+=t*.012,this.moved=!0):(this.ang+=t*.004,this.to=this.ang,this.moved=!0),this.b.dirty=!0}settle(){if(this.mode==="ped")return this.sel;let t=Math.round(-this.ang/(Math.PI/3));return this.select((t%6+6)%6),this.sel}update(t){let e=this.to-this.ang;Math.abs(e)>5e-4&&(this.ang+=e*Math.min(1,t/130),this.moved=!0),this.mode==="ring"&&(this.ring.rotation.y=this.ang,Le.forEach(n=>{this.isl[n].rotation.y=-this.ang})),this.sky.lerp(this.skyTo,Math.min(1,t/220)),this.sc.background=this.sky,this.sc.fog.color.copy(this.sky),this.floor.material.color.copy(this.sky).lerp(new Ht("#1f7fa8"),.45),!this.b.still&&this.b.q>0&&this.mode==="ring"&&this.isl[Le[this.sel]].children.forEach(n=>{n.userData.fig&&(n.scale.y=n.userData.s*(1+Math.sin(this.b.t*2+n.userData.ph)*.016))}),this.moved&&(this.b.shadow=!0,this.moved=!1)}};function bv(i,t,e,n){let s=j[e.id],r=e.a*1.15+e.h*.85+.6;for(let a of e.kw)r+=a==="guard"?.8:a==="poison"?2:a==="shell"?1.2:a==="thorn"?.7:a==="hide"?.6:0;return(s.turn||s.end)&&(r+=1.6),s.dead&&(r+=1),e.fz&&(r-=e.a*.5),n.some(a=>ci(a,e)&&!e.kw.includes("hide"))&&(r*=.72),i.weather&&!xc(i,t,e,i.weather.w)&&(r-=Math.min(e.h,i.weather.left/2)*.8),r}function Mr(i,t){if(i.over)return i.win===t?1e4:-1e4;let e=0;for(let n=0;n<2;n++){let s=i.P[n],r=i.P[1-n],a=0;for(let l of s.board)a+=bv(i,n,l,r.board);let o=s.hp+s.armor*.8;a+=o*.42-(o<12?(12-o)*.55:0),a+=Math.min(s.hand.length,7)*1.25,s.house&&(a+=j[s.house].cost*.75),s.cloth&&(a+=.5),i.weather&&!Dr(i,n,i.weather.w)&&(a-=i.weather.left*.25),a-=s.tired*1.5,e+=n===t?a:-a}return e}function Mv(i,t){let e=Ii(i);e.rng=Math.random()*2**31|0;let n=e.P[t].deck;for(let s=n.length-1;s>0;s--){let r=Math.floor(Math.random()*(s+1));[n[s],n[r]]=[n[r],n[s]]}return e}function Sv(i,t){for(let e=0;e<8;e++){let n=null,s=Mr(i,t);for(let r of i.P[t].board)if(Fn(i,r))for(let a of Os(i,r)){let o=Ii(i);pn(o,{k:"atk",u:r.u,tg:a});let l=Mr(o,t);l>s+1e-6&&(s=l,n={k:"atk",u:r.u,tg:a})}if(!n||(pn(i,n),i.over))break}return i}var Ed=(i,t)=>i.P[t].hand.map((e,n)=>[j[e.id],n]).filter(([e])=>e.cost>=5||e.cost===4&&e.t!=="animal").map(e=>e[1]),wv={easy:{beam:1,depth:3,noise:5,reply:!1,skip:.35},normal:{beam:4,depth:6,noise:1.1,reply:!1,skip:0},hard:{beam:7,depth:9,noise:0,reply:!0,skip:0}};function Qh(i,t="normal"){let e=wv[t],n=i.cur,s=Mv(i,n),r=u=>u.P.map(h=>h.hp+","+h.armor+","+h.sun+","+h.hand.length+","+(h.cloth||"")+","+(h.house||"")+":"+h.board.map(d=>d.id+d.a+"/"+d.h+(d.done?"d":"")+(d.fz?"f":"")).sort().join()).join("|")+(u.weather?u.weather.w:""),a=u=>{if(u.over)return Mr(u,n);let h=Ii(u);return h.rng=7,pn(h,{k:"end"}),h.over||e.reply&&Sv(h,1-n),Mr(h,n)},o=()=>e.noise?(Math.random()-.5)*2*e.noise:0,l=[{s,first:null}],c={v:a(s)+o(),first:{k:"end"}},f=new Set;for(let u=0;u<e.depth&&l.length;u++){let h=[];for(let d of l)for(let p of Au(d.s)){if(e.skip&&Math.random()<e.skip)continue;let _=Ii(d.s);if(!pn(_,p))continue;let m=r(_);if(f.has(m))continue;f.add(m);let g=d.first||p;if(_.over&&_.win===n)return g;h.push({s:_,first:g,v:Mr(_,n)+o()})}h.sort((d,p)=>p.v-d.v),l=h.slice(0,e.beam);for(let d of l){let p=a(d.s)+o();p>c.v&&(c={v:p,first:d.first})}}return c.first}function tu(i,t,e){let n=i.P[i.cur];if(t.k==="play"){let s=j[n.hand[t.i].id],r=i.weather&&i.weather.w;if(s.t==="cloth"&&r&&s.res.includes(r))return{cold:"\uCD94\uC6B0\uB2C8\uAE4C \uB530\uB73B\uD55C \uC637!",heat:"\uB354\uC6B0\uB2C8\uAE4C \uC2DC\uC6D0\uD55C \uC637!",rain:"\uBE44\uB97C \uB9C9\uC544 \uC904 \uC637!",dry:"\uD587\uBCD5\uACFC \uBAA8\uB798\uB97C \uB9C9\uC790!"}[r];if(s.t==="house"&&r&&s.res.includes(r))return"\uC9D1\uC774 \uC788\uC73C\uBA74 \uBAA8\uB450 \uC548\uC804\uD574!";if(s.play&&s.play[0][0]==="weather")return"\uB0A0\uC528\uB97C \uBC14\uAFD4 \uBCFC\uAE4C?"}if(t.k==="atk"&&typeof t.tg=="number"){let s=n.board.find(a=>a.u===t.u),r=i.P[1-i.cur].board.find(a=>a.u===t.tg);if(s&&r&&ci(s,r))return"\uBA39\uC774\uB97C \uCC3E\uC558\uB2E4!";if(r&&r.kw.includes("guard"))return"\uC9C0\uD0B4\uC774\uBD80\uD130 \uBB3C\uB9AC\uCE58\uC790."}return null}var Cd={atk:'<path d="M4 20l3.2-1 9.8-9.8L19 4l-5.200 2L4 15.800 3 19z"/><path d="M5 12.500l6.500 6.500-1.700 1.700L3.300 14.200z"/>',hp:'<path d="M12 21C5 15.500 2.500 12.300 2.500 8.600 2.500 5.700 4.700 3.500 7.400 3.500c1.900 0 3.600 1 4.600 2.700 1-1.700 2.700-2.700 4.600-2.700 2.700 0 4.900 2.200 4.900 5.100 0 3.700-2.500 6.900-9.500 12.400z"/>',sun:'<circle cx="12" cy="12" r="5.200"/><path d="M12 1l1.700 4h-3.400zM12 23l-1.700-4h3.400zM1 12l4-1.700v3.400zM23 12l-4 1.700v-3.400zM4.200 4.200l4 1.600-2.400 2.400zM19.800 19.800l-4-1.600 2.400-2.400zM4.200 19.800l1.600-4 2.400 2.400zM19.800 4.200l-1.600 4-2.400-2.400z"/>',armor:'<path d="M12 2l8.500 3v6.500c0 5-3.400 8.700-8.500 10.500C6.900 20.200 3.500 16.500 3.500 11.500V5z"/>',heat:'<path d="M10 3.500a2.500 2.500 0 015 0v9.300a5 5 0 11-5 0z"/><path d="M18 5h4v1.800h-4zM18 9h3v1.800h-3zM2.500 6l3.200 1.600-.8 1.600L1.700 7.600z"/>',cold:'<path d="M11 1.500h2v4l2.300-1.700 1.100 1.600L13 7.800v2.500l2.200-1.300.4-4 2 .2-.3 2.700 3.500-2 1 1.700-3.500 2 2.500 1.200-.9 1.800-3.700-1.700L14 12l2.200 1.200 3.700-1.700.9 1.800-2.500 1.200 3.500 2-1 1.700-3.500-2 .3 2.700-2 .2-.4-4-2.200-1.300v2.500l3.400 2.400-1.100 1.600-2.300-1.700v4h-2v-4l-2.300 1.700-1.100-1.600L11 16.300v-2.500l-2.200 1.300-.4 4-2-.2.3-2.700-3.500 2-1-1.700 3.500-2-2.500-1.200.9-1.800 3.700 1.700L10 12l-2.200-1.200-3.700 1.700-.9-1.800 2.500-1.200-3.500-2 1-1.700 3.500 2-.3-2.700 2-.2.4 4 2.200 1.300V7.800L7.600 5.400l1.100-1.600L11 5.500z"/>',rain:'<path d="M7 12.500a4.500 4.500 0 01-.4-9 5.500 5.500 0 0110.300-.2 4.600 4.600 0 01.600 9.200z"/><path d="M7.500 14.500l-2 5.500h2.200l1.600-5.500zM12.500 14.500l-2 7h2.200l1.700-7zM17.500 14.500l-2 5.500h2.200l1.600-5.500z"/>',dry:'<path d="M2 8.500c4-3 7 1.500 11-.5 3.300-1.700 6-2 9 .3v2.600c-3-2.300-5.500-1.800-8.500-.3-4.500 2.200-7.500-2-11.500.6zM2 14.500c4-3 7 1.500 11-.5 3.300-1.700 6-2 9 .3v2.600c-3-2.300-5.500-1.800-8.500-.3-4.500 2.200-7.500-2-11.500.6zM6 3.500h3v2H6zM15 3h2v2h-2zM8 19.500h3v2H8zM16 20h2v1.700h-2z"/>',clear:'<circle cx="12" cy="12" r="6"/>',guard:'<path d="M12 1.500l9 3.200v6.800c0 5.300-3.600 9.200-9 11-5.400-1.800-9-5.700-9-11V4.700z"/><path fill="#fff" d="M11 6h2v4.500h4v2h-4V18h-2v-5.500H7v-2h4z"/>',rush:'<path d="M14 1L4 13.500h6L8 23l11-13.500h-6.500z"/>',hide:'<path d="M21 3C10 2.500 3.500 7 3.500 13.500c0 1.700.5 3.300 1.400 4.600L3 21l1.700 1.200 2-2.900C14 22 21.500 16 21 3zM7.500 17.500c2-4.500 5-7.500 9-9.500-3.500 3-6 6-7.500 10z"/>',poison:'<path d="M12 1.500c4 5.500 7 9 7 13a7 7 0 01-14 0c0-4 3-7.500 7-13z"/><circle cx="9.500" cy="14" r="1.700" fill="#fff"/><circle cx="14.500" cy="14" r="1.700" fill="#fff"/><path fill="#fff" d="M10 17.500h4v1.700h-4z"/>',shell:'<circle cx="12" cy="12" r="10"/><path fill="#fff" opacity=".85" d="M6 10a6.500 6.500 0 015-5l.5 2A4.500 4.500 0 008 10.500z"/>',thorn:'<path d="M12 1l2.300 6.200L20 4.500l-2.200 5.700L23 12l-5.200 1.800 2.200 5.700-5.700-2.700L12 23l-2.300-6.200L4 19.500l2.200-5.700L1 12l5.200-1.800L4 4.500l5.700 2.700z"/>',meat:'<path d="M3 4c5.500 2.500 12.500 2.500 18 0v5.500C18 11 6 11 3 9.500zM5 10.700l2.200 7 2.300-6.500zM19 10.700l-2.200 7-2.300-6.500zM10.500 11.200h3L12 14.500z"/>',plant:'<path d="M21 3C11 3 4 7.500 4 14c0 1.200.2 2.300.7 3.300L3 21h2.300l1-2.200C14 21 21 15 21 3z"/>',fish:'<path d="M1.500 12C5 6.500 11.500 5 16 9.500L22 5v14l-6-4.500C11.500 19 5 17.500 1.500 12z"/><circle cx="6.800" cy="11" r="1.300" fill="#fff"/>',bug:'<ellipse cx="12" cy="14" rx="5" ry="7"/><circle cx="12" cy="6" r="3"/><path d="M2 9l5.500 2.500-.7 1.500L1.500 10.500zM22 9l-5.500 2.500.7 1.500 5.300-2.500zM1.500 15H7v1.600H1.500zM22.500 15H17v1.600h5.500zM3 22l4.500-3.700 1 1.300L4 23zM21 22l-4.500-3.700-1 1.300L20 23z"/>',house:'<path d="M12 2L1.500 11h3V21h6v-6h3v6h6V11h3z"/>',cloth:'<path d="M8 2.500L1.500 6.500l2 5 3-1V21.500h11V10.500l3 1 2-5L16 2.500c-.8 1.700-2.200 2.600-4 2.600S8.800 4.200 8 2.500z"/>',food:'<path d="M2 12h20c0 4.500-2.500 7.500-6 8.500V22H8v-1.500C4.500 19.500 2 16.500 2 12zM7 3h2v7H7zM11 2h2v8h-2zM15 3h2v7h-2z"/>',life:'<path d="M4 2h2v20H4zM7 3c5-2 8 2 14 0v11c-6 2-9-2-14 0z"/>',nature:'<circle cx="8.500" cy="8" r="4.500"/><path d="M9 21a4.500 4.500 0 01-.4-9 5.500 5.500 0 0110.300-.2A4.600 4.600 0 0119.500 21z"/>',animal:'<ellipse cx="12" cy="16" rx="5.500" ry="4.800"/><ellipse cx="4.500" cy="11" rx="2.200" ry="3"/><ellipse cx="19.500" cy="11" rx="2.200" ry="3"/><ellipse cx="8.800" cy="5.500" rx="2.200" ry="3.200"/><ellipse cx="15.200" cy="5.500" rx="2.200" ry="3.200"/>',fungi:'<path d="M12 2C6 2 2 6 2 11.500h20C22 6 18 2 12 2zM9 13h6l1 8.500H8z"/>',card:'<path d="M5 2h14v20H5z"/>',back:'<path d="M14.500 4l2 2-6 6 6 6-2 2-8-8z"/>',close:'<path d="M5 3l7 7 7-7 2 2-7 7 7 7-2 2-7-7-7 7-2-2 7-7-7-7z"/>',gear:'<path d="M10 1h4l.6 3 2 .9 2.600-1.700 2.800 2.800-1.700 2.600.9 2 3 .6v4l-3 .6-.9 2 1.700 2.600-2.800 2.800-2.600-1.700-2 .9-.6 3h-4l-.6-3-2-.9-2.600 1.700L2 20.400l1.700-2.600-.9-2-3-.6v-4l3-.6.900-2L2 6l2.800-2.800 2.600 1.700 2-.9z"/><circle cx="12" cy="12" r="4" fill="#fff"/>',book:'<path d="M2 4c4-1.500 7-1 9 .8V21c-2-1.800-5-2.300-9-.8zM22 4c-4-1.500-7-1-9 .8V21c2-1.800 5-2.300 9-.8z"/>',deck:'<path d="M7 2h13v16H7z"/><path d="M4 6h1.500v13.500H16V21H4z"/>',check:'<path d="M9 20l-7-7 2.500-2.500L9 15 20 4l2.500 2.500z"/>',sweat:'<path d="M12 2c4 5.500 6.500 8.500 6.500 12.500a6.500 6.500 0 01-13 0C5.500 10.500 8 7.500 12 2z"/>',plus:'<path d="M10 3h4v7h7v4h-7v7h-4v-7H3v-4h7z"/>',minus:'<path d="M3 10h18v4H3z"/>',copy:'<path d="M8 2h13v15H8z"/><path d="M3 7h3v12h11v3H3z"/>',sound:'<path d="M3 8.500h4L13 3v18l-6-5.500H3z"/><path d="M16 7.500a6 6 0 010 9l1.400 1.500a8 8 0 000-12z"/>',mute:'<path d="M3 8.500h4L13 3v18l-6-5.500H3z"/><path d="M15.500 9l1.300-1.300L22 13l-1.300 1.300zM20.700 7.700L22 9l-5.200 5.300-1.300-1.300z"/>',hand:'<path d="M9 2.500a1.800 1.800 0 013.600 0V11l5.800 1.300c1.500.4 2.400 1.700 2.100 3.200L19.300 22H9.700l-5.500-7.300c-.7-1 .6-2.500 1.800-1.700L9 15z"/>',mouse:'<path d="M12 1.500c-4 0-6.500 3-6.500 7V16c0 4 2.700 6.500 6.500 6.500s6.500-2.500 6.500-6.500V8.500c0-4-2.500-7-6.500-7z"/><path fill="#fff" d="M11 3.500h2v6h-2z"/>',robot:'<path d="M11 1h2v4h6v13H5V5h6zM2 9h2v6H2zM20 9h2v6h-2zM7 20h10v2H7z"/><circle cx="9" cy="10.500" r="1.800" fill="#fff"/><circle cx="15" cy="10.500" r="1.800" fill="#fff"/><path fill="#fff" d="M9 14.500h6V16H9z"/>',two:'<circle cx="7" cy="7" r="4"/><circle cx="17" cy="7" r="4"/><path d="M0 21c0-5 3-8.500 7-8.500 2 0 3.700.800 5 2.200 1.300-1.400 3-2.200 5-2.200 4 0 7 3.500 7 8.500z"/>',link:'<path d="M3 4h18v12h-7v3h4v2H6v-2h4v-3H3z"/><path fill="#fff" d="M5 6h14v8H5z"/>'};Object.assign(Cd,{skull:'<path d="M12 1.500C6 1.500 2 5.500 2 11c0 3.500 1.800 6 4.500 7.300V22h11v-3.700C20.200 17 22 14.500 22 11c0-5.500-4-9.500-10-9.500z"/><circle cx="8" cy="11.500" r="2.600" fill="#fff"/><circle cx="16" cy="11.500" r="2.600" fill="#fff"/><path fill="#fff" d="M12 14l1.500 3h-3zM9.500 19.500h1.200V22H9.500zM13.300 19.500h1.200V22h-1.200z"/>',undo:'<path d="M9 3v4.500h5.500a7 7 0 010 14H6v-3.300h8.500a3.700 3.700 0 000-7.400H9v4.500L1.500 9z"/>',bulb:'<path d="M12 1.500A7.500 7.500 0 007.500 15c.8.700 1 1.300 1 2.200h7c0-.9.200-1.500 1-2.200A7.500 7.500 0 0012 1.500zM8.700 18.500h6.600v1.600H8.700zM10 21h4v1.500h-4z"/>',talk:'<path d="M2 3h20v14h-9l-5.500 5V17H2z"/>',log:'<path d="M3 3h4v4H3zM9 3.500h12v3H9zM3 10h4v4H3zM9 10.500h12v3H9zM3 17h4v4H3zM9 17.500h12v3H9z"/>',full:'<path d="M2 2h8v3H5v5H2zM14 2h8v8h-3V5h-5zM2 14h3v5h5v3H2zM19 14h3v8h-8v-3h5z"/>',swap:'<path d="M7 2l5 5H9v8H5V7H2zM17 22l-5-5h3V9h4v8h3z"/>',find:'<path d="M10 2a8 8 0 106.200 13.100l5 5 2-2-5-5A8 8 0 0010 2zm0 3a5 5 0 110 10 5 5 0 010-10z"/>',edit:'<path d="M16 2l6 6L8.500 21.500 2 22l.5-6.500z"/>',play:'<path d="M5 2l16 10L5 22z"/>'});var Rt=(i,t="")=>`<svg class="ic ${t}" viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">${Cd[i]||""}</svg>`;var Rd=i=>{let t=i.charCodeAt(i.length-1)-44032;return t>=0&&t<11172&&t%28>0},Tv=i=>{let t=i.charCodeAt(i.length-1)-44032;return t>=0&&t<11172&&t%28===8},He=(i,t)=>{let[e,n]=t.split("/");return t==="\uC73C\uB85C/\uB85C"?i+(Rd(i)&&!Tv(i)?"\uC73C\uB85C":"\uB85C"):i+(Rd(i)?e:n)},jl={me:"\uB098",ally:"\uC6B0\uB9AC \uD3B8 \uD558\uB098",allies:"\uC6B0\uB9AC \uD3B8 \uBAA8\uB450",any:"\uB098 \uB610\uB294 \uC6B0\uB9AC \uD3B8 \uD558\uB098",self:"\uC790\uC2E0",rand:"\uC6B0\uB9AC \uD3B8 \uD558\uB098(\uBB34\uC791\uC704)",randAnimal:"\uC6B0\uB9AC \uB3D9\uBB3C \uD558\uB098(\uBB34\uC791\uC704)",animals:"\uC6B0\uB9AC \uB3D9\uBB3C \uBAA8\uB450",plants:"\uC6B0\uB9AC \uC2DD\uBB3C \uBAA8\uB450",foe:"\uC0C1\uB300 \uD558\uB098",foeU:"\uC0C1\uB300 \uD3B8 \uD558\uB098",foes:"\uC0C1\uB300 \uD3B8 \uBAA8\uB450",randFoe:"\uC0C1\uB300 \uD3B8 \uD558\uB098(\uBB34\uC791\uC704)",foeHero:"\uC0C1\uB300 \uD0D0\uD5D8\uAC00"},Av={plant:"\uC2DD\uBB3C",animal:"\uB3D9\uBB3C"},Ev=(i,t)=>i&&t?`\uACF5\uACA9\uB825 +${i}, \uCCB4\uB825 +${t}`:i?`\uACF5\uACA9\uB825 +${i}`:`\uCCB4\uB825 +${t}`;function Cv(i){let t=i[i.length-1];switch(i[0]){case"dmg":return`${jl[t]}\uC5D0\uAC8C \uD53C\uD574 ${i[1]}`;case"heal":return t==="me"?`\uB0B4 \uCCB4\uB825 ${i[1]} \uD68C\uBCF5`:`${jl[t]} \uCCB4\uB825 ${i[1]} \uD68C\uBCF5`;case"buff":return`${jl[t]} ${Ev(i[1],i[2])}`;case"draw":return i[2]?`${Av[i[2]]} \uCE74\uB4DC ${i[1]}\uC7A5 \uBF51\uAE30`:`\uCE74\uB4DC ${i[1]}\uC7A5 \uBF51\uAE30`;case"armor":return`\uB0B4 \uBC29\uC5B4\uB3C4 +${i[1]}`;case"sun":return`\uC774\uBC88 \uCC28\uB840 \uD587\uBE5B +${i[1]}`;case"freeze":return`${He(jl[t].replace("(\uBB34\uC791\uC704)",""),"\uC744/\uB97C")}${t.startsWith("rand")?" \uBB34\uC791\uC704\uB85C":""} \uB208\uC5D0 \uAC00\uB450\uAE30`;case"weather":return`\uB0A0\uC528\uB97C ${He(li[i[1]].set,"\uC73C\uB85C/\uB85C")} \uBC14\uAFB8\uAE30`;case"clear":return"\uB0A0\uC528\uB97C \uB9D1\uAC8C \uBC14\uAFB8\uAE30";case"summon":return`${He(j[i[1]].n,"\uC744/\uB97C")} ${i[2]}\uAC1C \uB0B4\uB193\uAE30`.replace(/개 내놓기$/,j[i[1]].t==="animal"?"\uB9C8\uB9AC \uB0B4\uB193\uAE30":"\uADF8\uB8E8 \uB0B4\uB193\uAE30");case"kill":return"\uC0C1\uB300 \uD3B8\uC758 \uC791\uC740 \uB3D9\uBB3C \uD558\uB098\uB97C \uC4F0\uB7EC\uB728\uB9AC\uAE30";case"if":return`${{"w:cold":"\uCD94\uC6B8 \uB54C",cloth:"\uC637\uC744 \uC785\uC5C8\uC73C\uBA74",house:"\uC9D1\uC774 \uC788\uC73C\uBA74",plant:"\uC6B0\uB9AC \uC2DD\uBB3C\uC774 \uC788\uC73C\uBA74",animals:"\uB2E4\uB978 \uC6B0\uB9AC \uB3D9\uBB3C\uC774 \uC788\uC73C\uBA74"}[i[1]]} ${Si(i[2])}`}return""}var Si=i=>i.map(Cv).join(", ");function Aa(i){let t=[];for(let n of i.kw||[])t.push([Pi[n].n,null,n]);let e=i.t==="animal"||i.t==="plant"||i.t==="fungi";return i.play&&t.push([e?"\uB0BC \uB54C":"",Si(i.play)]),i.eat&&t.push(["\uC7A1\uC544\uBA39\uC73C\uBA74",Si(i.eat)]),i.turn&&t.push(["\uB0B4 \uCC28\uB840 \uC2DC\uC791",Si(i.turn)]),i.end&&t.push(["\uB0B4 \uCC28\uB840 \uB05D",Si(i.end)]),i.die&&t.push(["\uC4F0\uB7EC\uC9C0\uBA74",Si(i.die)]),i.dead&&t.push(["\uB204\uAC00 \uC4F0\uB7EC\uC9C8 \uB54C\uB9C8\uB2E4",Si(i.dead)]),t}var Ql=i=>i.res.length?i.res.map(t=>li[t].n).join("\xB7"):"";function Pd(i){return i.t==="cloth"?`\uB098\uB97C ${He(Ql(i),"\uC73C\uB85C/\uB85C").replace(/(으로|로)$/,"")}\uC5D0\uC11C \uC9C0\uCF1C\uC694. \uBC29\uC5B4\uB3C4 +${i.armor}`:i.t==="house"?`\uC6B0\uB9AC \uD3B8 \uBAA8\uB450\uB97C ${Ql(i)}\uC5D0\uC11C \uC9C0\uCF1C\uC694.`:""}var eu=["","\uC791\uC740","\uC911\uAC04 \uD06C\uAE30","\uD070","\uC544\uC8FC \uD070"],Id={meat:"\uC790\uAE30\uBCF4\uB2E4 \uC791\uC740 \uB3D9\uBB3C",plant:"\uD480\uACFC \uC791\uC740 \uC2DD\uBB3C",fish:"\uBB3C\uACE0\uAE30",bug:"\uBC8C\uB808"};function tc(i,t){let e=Nt[i].power;if(!e.season)return Si(e.ops);let n=Us[((t||1)-1)%4];return`${n.n}: ${Si(n.ops)}`}var et=(i,t=document)=>t.querySelector(i),wi=(i,t=document)=>[...t.querySelectorAll(i)],Ee=i=>{let t=document.createElement("template");return t.innerHTML=i.trim(),t.content.firstChild},Me=i=>String(i).replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),ai=i=>new Promise(t=>setTimeout(t,i)),Ld={},cn=i=>Ld[i]||"";async function Dd(){let i=await Yl("art"),t=new DataView(i.buffer).getUint32(0,!0),e=JSON.parse(new TextDecoder().decode(i.subarray(4,4+t))),n=4+t;for(let[s,r]of e)Ld[s]=URL.createObjectURL(new Blob([i.subarray(n,n+r)],{type:"image/webp"})),n+=r}var Ea=i=>Nt[j[i].c]||Fs,Rv={plant:"\uD480",meat:"\uACE0\uAE30",fish:"\uBB3C\uACE0\uAE30",bug:"\uBC8C\uB808"},Pv=i=>i.t==="animal"&&!Aa(i).length?`<p class="pl">${i.eats.length?i.eats.map(t=>Rv[t]).join("\xB7")+(i.eats.at(-1)==="plant"?"\uC744":"\uB97C")+" \uBA39\uB294 ":""}${eu[i.size]} \uB3D9\uBB3C</p>`:"",Iv=i=>Pv(i)+(i.t==="cloth"||i.t==="house"?`<p>${Pd(i)}</p>`:"")+Aa(i).map(([t,e,n])=>e?`<p>${t?`<b>${t}</b> `:""}${e}</p>`:`<b class="kwt">${Rt(n)}${t}</b>`).join("");function Qi(i,t=""){let e=j[i],n=Ea(i),s=rn(e.t);return`<div class="card t-${e.t}" data-id="${i}" style="--cc:${n.color};--cd:${n.dark}"><span class="cin"><img src="${cn(i)}" alt="" draggable="false"><b class="cost">${e.cost}</b><span class="nm">${e.n}</span><span class="tx">${Iv(e)}</span><span class="ft">${e.eats?.length?`<i class="eats">${e.eats.map(r=>Rt(r)).join("")}</i>`:`<i class="ty">${Rt(e.t==="plant"?"plant":e.t)}${Fa[e.t]}</i>`}${e.res.length?`<i class="rs">${e.res.map(r=>Rt(r,"r-"+r)).join("")}</i>`:""}</span>${s&&e.a>0?`<b class="ca">${e.a}</b>`:""}${s?`<b class="ch">${e.h}</b>`:e.t==="cloth"?`<b class="ch arm">${e.armor}</b>`:""}${t}</span></div>`}function ec(i){let t=j[i],e=[];return t.t==="animal"&&(e.push(`${eu[t.size]} \uB3D9\uBB3C`),t.eats.length&&e.push(`\uBA39\uC774: ${t.eats.map(n=>Id[n]).join(", ")}`)),t.t==="plant"&&e.push(t.big?"\uB2E4 \uC790\uB780 \uB098\uBB34\uB77C \uD55C\uC785\uC5D0 \uBA39\uD788\uC9C0 \uC54A\uC544\uC694":"\uCD08\uC2DD\uB3D9\uBB3C\uC774 \uD55C\uC785\uC5D0 \uBA39\uC744 \uC218 \uC788\uC5B4\uC694"),rn(t.t)&&e.push(t.res.length?`\uACAC\uB514\uB294 \uB0A0\uC528: ${Ql(t)}`:"\uACAC\uB514\uB294 \uB0A0\uC528 \uC5C6\uC74C"),e}function ts(i,t){let e=j[i];return`<div class="bigc">${Qi(i)}<div class="bf" style="--cd:${Ea(i).dark}">${t?`<ul>${ec(i).map(n=>`<li>${n}</li>`).join("")}</ul>`:""}${t&&e.kw?.length?`<ul class="kwx">${e.kw.map(n=>`<li>${Rt(n)}<b>${Pi[n].n}</b> ${Pi[n].d}</li>`).join("")}</ul>`:""}<p><b>${e.r}</b> ${e.f}</p></div></div>`}var Sr=i=>i.trim().split(/\s+/).flatMap(t=>{let[e,n]=t.split("*");return Array(+(n||2)).fill(e)}),wr={tropic:{n:"\uC6B0\uAC70\uC9C4 \uC232",ids:Sr("leafant dartfrog piranha*1 toucan orangutan giraffe*1 jaguar lion*1 elephant*1 cacao*1 banana*1 rafflesia aodai*1 sarong*1 stilt*1 nasigoreng*1 carnival*1 squall*1")},arid:{n:"\uC0AC\uB9C9\uC758 \uC0AC\uB0E5\uAFBC",ids:Sr("kangaroorat scorpion fennec meerkat locust*1 sidewinder thornydevil*1 cheetah ostrich*1 oryx*1 camel*1 cactus*1 datepalm*1 thobe*1 tagelmust*1 mudhouse*1 kebab*1 sandstorm*1")},temperate:{n:"\uC0AC\uACC4\uC808 \uC774\uC57C\uAE30",ids:Sr("honeybee squirrel*1 swallow hedgehog redfox crane*1 eagleowl*1 boar*1 panda*1 moonbear*1 rice*1 oak*1 olive*1 hanbok*1 hanok*1 kimchi pasta*1 chuseok*1 monsoon*1")},taiga:{n:"\uB208 \uB36E\uC778 \uD0C0\uC774\uAC00",ids:Sr("snowhare woodpecker salmon*1 beaver wolf lynx*1 wolverine moose brownbear*1 tiger*1 lingonberry*1 birch*1 spruce*1 ushanka*1 izba*1 maplesyrup*1 sauna*1 firstsnow*1")},polar:{n:"\uC5BC\uC74C \uB098\uB77C",ids:Sr("lemming arctictern arcticfox sleddog snowyowl harpseal*1 reindeer penguin walrus*1 polarbear*1 orca*1 arcticwillow*1 anorak*1 igloo*1 stockfish*1 herding*1 blizzard*1")},alpine:{n:"\uAD6C\uB984 \uC704 \uB9C8\uC744",ids:Sr("pika chinchilla alpaca llama*1 vicuna ibex ethiopianwolf*1 condor*1 snowleopard*1 yak*1 potato*1 edelweiss*1 poncho*1 stonehouse*1 reedisland*1 buttertea intiraymi*1 quinoa*1")}};for(let i in wr)wr[i].ids.length!==Kt.deck&&console.warn("\uAE30\uBCF8 \uB371 \uC7A5\uC218",i,wr[i].ids.length);var Nd="gihu-v1",nc={decks:[],sel:{clim:"tropic",deck:"s:tropic"},seen:{},stamp:{},games:0,wins:0,winBy:{},tut:!1,name:"",last:null,mute:!1,opt:{sfx:7,bgm:4,q:-1,fast:!1,still:!1,autoend:!1}},vt=structuredClone(nc);try{let i=JSON.parse(localStorage.getItem(Nd));i&&typeof i=="object"&&(vt={...structuredClone(nc),...i,opt:{...nc.opt,...i.opt}},vt.decks=(Array.isArray(vt.decks)?vt.decks:[]).filter(t=>t&&Array.isArray(t.ids)&&typeof t.id=="string").map(t=>({...t,n:String(t.n||"\uB0B4 \uB371").slice(0,12),ids:t.ids.filter(e=>j[e])})))}catch{}var qe=()=>{try{localStorage.setItem(Nd,JSON.stringify(vt))}catch{}},nu="gihu-save",es=i=>{try{i?localStorage.setItem(nu,JSON.stringify(i)):localStorage.removeItem(nu)}catch{}},ic=()=>{try{let i=JSON.parse(localStorage.getItem(nu));return i&&(i.code||i.g&&i.g.P&&!i.g.over)&&Date.now()-i.at<864e5*3?i:null}catch{return null}},Ud=()=>(vt=structuredClone(nc),qe(),vt),Tr=i=>[{id:"s:"+i,n:wr[i].n,clim:i,ids:wr[i].ids,base:!0},...vt.decks.filter(t=>t.clim===i)],_n=i=>i.startsWith("s:")?Tr(i.slice(2))[0]:vt.decks.find(t=>t.id===i),ns=i=>i&&!cs(i.clim,i.ids),Fd=["tropic","arid","temperate","taiga","polar","alpine"];function kd(i){let t={};return i.ids.forEach(e=>t[e]=(t[e]||0)+1),"GH"+Fd.indexOf(i.clim)+Object.keys(t).sort((e,n)=>dn.indexOf(e)-dn.indexOf(n)).map(e=>(dn.indexOf(e)*2+t[e]-1).toString(36).padStart(2,"0")).join("").toUpperCase()}function Od(i){if(i=String(i||"").replace(/\s/g,"").toLowerCase(),!/^gh[0-5]([0-9a-z]{2})+$/.test(i))return null;let t=Fd[+i[2]],e=[];for(let n=3;n<i.length;n+=2){let s=parseInt(i.slice(n,n+2),36),r=dn[s>>1];if(!r)return null;e.push(r),s&1&&e.push(r)}return cs(t,e)?null:{clim:t,ids:e}}var Se=null,Ca,Ps,sc=0,ac=null,iu=0;function su(){if(Se){Se.state==="suspended"&&Se.resume();return}let i=window.AudioContext||window.webkitAudioContext;if(!i)return;try{Se=new i}catch{return}Ca=Se.createGain(),Ps=Se.createGain();let t=Se.createDynamicsCompressor();Ca.connect(t),Ps.connect(t),t.connect(Se.destination),ru(),ac&&Ar(ac,!0)}function ru(){Se&&(Ca.gain.value=vt.opt.sfx/10*.8,Ps.gain.value=vt.opt.bgm/10*.35)}function de(i,t,e,n="sine",s=.3,r,a=Ca){let o=Se.createOscillator(),l=Se.createGain(),c=Se.currentTime+t;o.type=n,o.frequency.setValueAtTime(i,c),r&&o.frequency.exponentialRampToValueAtTime(r,c+e),l.gain.setValueAtTime(1e-4,c),l.gain.exponentialRampToValueAtTime(s,c+.008),l.gain.exponentialRampToValueAtTime(1e-4,c+e),o.connect(l),l.connect(a),o.start(c),o.stop(c+e+.02)}var rc;function hn(i,t,e,n=1,s=.3,r="bandpass",a){if(!rc){rc=Se.createBuffer(1,Se.sampleRate,Se.sampleRate);let u=rc.getChannelData(0);for(let h=0;h<u.length;h++)u[h]=Math.random()*2-1}let o=Se.createBufferSource(),l=Se.createBiquadFilter(),c=Se.createGain(),f=Se.currentTime+i;o.buffer=rc,o.loop=!0,l.type=r,l.frequency.setValueAtTime(e,f),a&&l.frequency.exponentialRampToValueAtTime(a,f+t),l.Q.value=n,c.gain.setValueAtTime(1e-4,f),c.gain.exponentialRampToValueAtTime(s,f+.01),c.gain.exponentialRampToValueAtTime(1e-4,f+t),o.connect(l),l.connect(c),c.connect(Ca),o.start(f,Math.random()*.5),o.stop(f+t+.02)}var Lv={tap:()=>de(620,0,.06,"triangle",.16),draw:()=>hn(0,.13,2400,.8,.22,"bandpass",5200),pick:()=>de(440,0,.07,"triangle",.16,620),place:()=>{de(150,0,.16,"sine",.5,70),hn(0,.07,900,.7,.25)},cloth:()=>{hn(0,.22,1500,.6,.22,"bandpass",3600),de(660,.08,.2,"triangle",.15)},house:()=>{[0,.09,.18].forEach((i,t)=>{de(200+t*40,i,.1,"square",.1,120),hn(i,.05,1400,1,.22)})},hit:()=>{hn(0,.12,700,.7,.5),de(170,0,.14,"square",.16,60)},eat:()=>{hn(0,.06,1300,1.4,.5),hn(.1,.07,1e3,1.4,.5),de(240,.2,.16,"sine",.3,480)},heal:()=>[523,659,784].forEach((i,t)=>de(i,t*.06,.22,"sine",.16)),buff:()=>[440,587].forEach((i,t)=>de(i,t*.07,.16,"triangle",.18)),armor:()=>{de(880,0,.14,"triangle",.16,640),hn(0,.05,3e3,2,.14)},shell:()=>de(1200,0,.2,"sine",.22,500),poison:()=>de(300,0,.3,"sawtooth",.09,90),die:()=>{de(300,0,.22,"triangle",.16,90),hn(.03,.16,500,.6,.18)},snow:()=>{hn(0,.3,5200,2,.16,"highpass"),de(1500,0,.25,"sine",.1,700)},turn:()=>{de(523,0,.16,"triangle",.22),de(784,.12,.28,"triangle",.22)},foe:()=>{de(392,0,.14,"triangle",.13),de(330,.1,.2,"triangle",.13)},no:()=>de(190,0,.14,"square",.07,150),win:()=>[523,659,784,1047,784,1047].forEach((i,t)=>de(i,t*.13,.32,"triangle",.24)),lose:()=>[440,392,330,262].forEach((i,t)=>de(i,t*.18,.34,"triangle",.17)),stamp:()=>{de(120,0,.14,"sine",.5,60),hn(0,.05,500,.6,.4)},heat:()=>hn(0,.9,300,.5,.18,"lowpass",900),cold:()=>hn(0,1.2,900,3,.2,"bandpass",500),rain:()=>hn(0,1.3,2600,.4,.16),dry:()=>hn(0,1.2,420,1.2,.26,"bandpass",1100),clear:()=>[659,784,988].forEach((i,t)=>de(i,t*.08,.3,"sine",.14))};function wt(i){if(!(!Se||Se.state!=="running"||!vt.opt.sfx))try{Lv[i]?.()}catch{}}var Dv={home:[0,2,4,7,9],tropic:[0,2,4,7,9],arid:[0,1,4,5,8],temperate:[0,2,4,7,9],taiga:[0,2,3,7,8],polar:[0,2,7,9,11],alpine:[0,3,5,7,10]},Nv={home:262,tropic:294,arid:247,temperate:262,taiga:220,polar:294,alpine:247};function Ar(i,t){if(ac===i&&sc&&!t||(ac=i,clearInterval(sc),sc=0,!Se||!i))return;iu=0;let e=2;sc=setInterval(()=>{if(document.hidden||!vt.opt.bgm||Se.state!=="running")return;let s=Dv[i],r=Nv[i],a=iu%16;if(a%8===0&&(de(r/2,0,1.5,"sine",.3,null,Ps),de(r/2*1.5,.02,1.3,"sine",.14,null,Ps)),a%2===0?Math.random()<.72:Math.random()<.28){e=Math.max(0,Math.min(9,e+Math.floor(Math.random()*5)-2));let o=r*2**((s[e%5]+12*Math.floor(e/5))/12);de(o,0,.5,"triangle",.22,null,Ps),de(o*4,0,.05,"sine",.05,null,Ps)}iu++},i==="home"?300:270)}var oc=["\uC548\uB155!","\uC798\uD588\uC5B4!","\uACE0\uB9C8\uC6CC!","\uC6B0\uC544!","\uC557, \uC2E4\uC218!","\uC88B\uC740 \uD310\uC774\uC5C8\uC5B4!"],Bd="#ffd23f",zd="#ff5a45",Vd="#ff9d2e",lc=class{constructor(t,e){Object.assign(this,{app:t,o:e,b:t.board,busy:!0,sel:null,dead:!1,view:e.me??0,chain:Promise.resolve(),pend:0,undoS:[],log:e.log||[],known:new Set,hov:-1,hurry:!1,warned:0}),this.g=e.state||ks({seed:e.seed??Math.random()*2**31|0,decks:e.decks,climates:e.clims,names:e.names,first:e.first??null,mull:!e.tut}),this.root=et("#battle"),this.V=null,this.tags=new Map,this.bind()}get me(){return this.view}side(t){return t===this.view?0:1}mine(){return!this.g.over&&!this.dead&&!this.g.mull&&this.g.cur===this.view&&!this.busy&&(this.o.mode==="hot"||this.g.cur===(this.o.me??0))}async begin(){this.pics=[...new Set(this.g.P.flatMap(s=>[...s.deck,...s.hand.map(r=>r.id)]))].map(s=>{let r=new Image;return r.src=cn(s),r});let t=this.g,e=this.root;e.hidden=!1,e.className="scr battle",e.innerHTML=this.html(),this.grab(),this.b.alt=null,this.b.reset(),this.b.scene(t.P[this.view].clim,t.P[1-this.view].clim),this.b.onframe=()=>this.track(),this.snap();for(let s of[0,1])this.b.hero(this.side(s),t.P[s].cloth,!0);this.app.resize(),this.draw(!0),Ar(t.P[this.view].clim);let n=t.ev.filter(s=>s.e!=="draw");if(t.ev=[],this.busy=!0,!this.o.tut&&!this.o.resumed&&await this.intro(),!this.dead){if(t.mull){if(await this.opening(),this.dead)return}else await this.show(n.length||this.o.resumed?[{e:"turn",p:t.cur,sun:t.P[t.cur].sun,n:1}]:[]);this.busy=!1,this.refresh(),this.store(),this.next()}}grab(){let t=this.root;this.H={top:et(".coach",t),hand:et(".hand",t),end:et(".endb",t),tags:et(".tags",t),pow:et(".powb",t),wx:et(".wx",t),sun:et(".sun",t),foeh:et(".foeh",t),svg:et(".arrow",t),info:et(".info",t),pre:et(".preview",t),fly:et(".fly",t),tip:et(".tip",t),log:et(".logs",t),undo:et(".undob",t),hint:et(".hintb",t)},this.drawLog()}async opening(){let t=this.g,e=this.o.mode==="hot";this.o.mode==="ai"&&!t.mull[1-this.view]&&pn(t,{k:"mull",p:1-this.view,x:Ed(t,1-this.view)});let n=e?[1,0]:[this.o.me??0];for(let s of n){if(!t.mull||t.mull[s])continue;e&&await this.cover1(s,"\uCC98\uC74C \uC190\uC5D0 \uB4E4 \uCE74\uB4DC\uB97C \uACE8\uB77C\uC694.");let r=await this.choose(s);if(this.dead)return;this.o.net&&this.o.net.mull(r),t.mull&&pn(t,{k:"mull",p:s,x:r}),await this.swap(r)}e&&this.view!==0&&this.reseat(0),t.mull&&(this.coach("\uCE5C\uAD6C\uAC00 \uCE74\uB4DC\uB97C \uACE0\uB974\uACE0 \uC788\uC5B4\uC694."),await new Promise(s=>{this.mullDone=s,t.mull||s()})),!this.dead&&(this.coach(""),this.snap(),this.known=new Set,this.refresh(),this.stats(),await this.show([{e:"turn",p:t.cur,sun:t.P[t.cur].sun,n:1}]))}peerMull(t){let e=1-(this.o.me??0);this.g.mull&&!this.g.mull[e]&&(pn(this.g,{k:"mull",p:e,x:t}),this.g.mull||this.mullDone?.())}choose(t){let e=this.g,n=e.P[t].hand;return new Promise(s=>{let r=new Set,a=Ee(`<div class="mull"><h2>\uBC14\uAFC0 \uCE74\uB4DC\uB97C \uB204\uB974\uC138\uC694</h2><p>${e.cur===t?"\uB0B4\uAC00 \uBA3C\uC800 \uC2DC\uC791\uD574\uC694.":"\uB098\uC911\uC5D0 \uC2DC\uC791\uD574\uC11C \uCE74\uB4DC\uB97C \uD55C \uC7A5 \uB354 \uBC1B\uACE0 \uC21C\uD48D\uB3C4 \uBC1B\uC558\uC5B4\uC694."}</p><div class="mc">${n.map((c,f)=>c.id==="tailwind"?"":`<button data-i="${f}" aria-pressed="false" aria-label="${j[c.id].n} \uBC14\uAFB8\uAE30">${Qi(c.id)}<i>${Rt("swap")}\uBC14\uAFB8\uAE30</i></button>`).join("")}</div><button class="btn main big" data-a="ok">\uC774\uB300\uB85C \uC2DC\uC791</button></div>`);this.root.append(a),this.mullEl=a;let o=()=>{clearTimeout(l),a.remove(),this.mullEl=null,s([...r])},l=this.o.net?setTimeout(o,4e4):0;a.onclick=c=>{let f=c.target.closest("button");if(!f)return;if(f.dataset.a)return wt("turn"),o();let u=+f.dataset.i;r.has(u)?r.delete(u):r.add(u),f.setAttribute("aria-pressed",r.has(u)),wt("pick"),et("[data-a]",a).textContent=r.size?`${r.size}\uC7A5 \uBC14\uAFB8\uACE0 \uC2DC\uC791`:"\uC774\uB300\uB85C \uC2DC\uC791"}})}async swap(t){this.known=new Set(this.g.P[this.view].hand.filter((e,n)=>!t.includes(n)).map(e=>e.k)),this.refresh(),t.length&&(wt("draw"),await ai(450))}html(){let t=this.g.P,e=t[this.view],n=t[1-this.view],s=(r,a)=>`<div class="plate ${a}" data-h="${r}"><span class="pn">${Me(t[r].name)}</span><span class="pcl" style="background:${Nt[t[r].clim].color}">${Nt[t[r].clim].n}</span><b class="php">${Rt("hp")}<i></i></b><b class="par">${Rt("armor")}<i></i></b><span class="pres"></span></div>`;return`<div class="tags"></div><svg class="arrow" aria-hidden="true"><path class="ab"/><path class="ah"/></svg><div class="coach" role="status" aria-live="polite"></div><button class="rb menu" aria-label="\uBA54\uB274">${Rt("gear")}</button><div class="foeh" aria-label="\uC0C1\uB300 \uC190\uC5D0 \uB4E0 \uCE74\uB4DC"></div>${s(1-this.view,"foe")}${s(this.view,"mine")}<div class="wx"></div><button class="powb"></button><button class="sun"></button><div class="logs" role="button" tabindex="0" aria-label="\uC9C0\uAE08\uAE4C\uC9C0\uC758 \uAE30\uB85D \uBCF4\uAE30"></div>${this.o.tut||this.o.mode==="hot"?"":`<button class="rb sm talkb" aria-label="\uC778\uC0AC\uB9D0 \uBCF4\uB0B4\uAE30">${Rt("talk")}</button>`}<div class="acts">${this.o.net||this.o.tut?"":`<button class="rb sm undob" aria-label="\uB418\uB3CC\uB9AC\uAE30" title="\uB418\uB3CC\uB9AC\uAE30 (Z)">${Rt("undo")}</button>`}${this.o.mode==="ai"?`<button class="rb sm hintb" aria-label="\uB3C4\uC6C0\uB9D0" title="\uC5B4\uB5BB\uAC8C \uD560\uAE4C? (H)">${Rt("bulb")}</button>`:""}</div><button class="endb"></button><div class="hand"></div><div class="preview"></div><div class="tip" hidden></div><div class="info" hidden></div><div class="fly"></div>`}async intro(){let t=this.g,e=t.cur===this.view,n=Ee(`<div class="vs"><div class="vh" style="--c:${Nt[t.P[1-this.view].clim].color}"><b>${Me(t.P[1-this.view].name)}</b><span>${Nt[t.P[1-this.view].clim].n}</span></div><div class="vh me" style="--c:${Nt[t.P[this.view].clim].color}"><b>${Me(t.P[this.view].name)}</b><span>${Nt[t.P[this.view].clim].n}</span></div><p>${e?"\uB0B4\uAC00 \uBA3C\uC800 \uC2DC\uC791\uD574\uC694":He(t.P[t.cur].name,"\uC774/\uAC00")+" \uBA3C\uC800 \uC2DC\uC791\uD574\uC694"}</p></div>`);this.root.append(n),wt("turn"),await ai(1700),n.classList.add("out"),await ai(300),n.remove()}snap(){let t=this.g;this.V={hp:t.P.map(e=>e.hp),ar:t.P.map(e=>e.armor),sun:t.P.map(e=>e.sun),max:t.P.map(e=>e.sunMax),cloth:t.P.map(e=>e.cloth),house:t.P.map(e=>e.house),hand:t.P.map(e=>e.hand.length),deck:t.P.map(e=>e.deck.length),wx:t.weather&&{...t.weather},B:t.P.map(e=>e.board.map(n=>({u:n.u,id:n.id,a:n.a,h:n.h,m:n.m,kw:n.kw.slice(),fz:n.fz})))}}draw(){this.H.tags.innerHTML="",this.tags.clear();for(let t of[0,1]){for(let e of this.V.B[t])this.b.addUnit(e.u,e.id,this.side(t)),this.tag(e,t),e.fz&&this.b.freeze(e.u,!0);this.b.order(this.side(t),this.V.B[t].map(e=>e.u)),this.V.house[t]&&this.b.house(this.side(t),this.V.house[t])}this.b.setSky(this.V.wx&&this.V.wx.w,0),this.stats(),this.refresh()}tag(t,e){let n=Ee(`<div class="tag s${this.side(e)}"><span class="kw"></span><b class="ta"></b><b class="th"></b><span class="eat">\uB0E0!</span><span class="sk">${Rt("skull")}</span><span class="fx"></span><span class="res"></span></div>`);this.tags.set(t.u,n),this.H.tags.append(n),this.retag(t,e)}find(t){for(let e of[0,1]){let n=this.V.B[e].find(s=>s.u===t);if(n)return[n,e]}return[null,-1]}retag(t,e){let n=this.tags.get(t.u);if(!n)return;let s=j[t.id],r=et(".ta",n),a=et(".th",n);r.textContent=t.a,r.hidden=t.a<=0,a.textContent=t.h,r.classList.toggle("up",t.a>s.a),a.classList.toggle("dn",t.h<t.m),a.classList.toggle("up",t.h>=t.m&&t.m>s.h),et(".kw",n).innerHTML=t.kw.map(f=>Rt(f,"k-"+f)).join(""),n.classList.toggle("hid",t.kw.includes("hide")),n.classList.toggle("sh",t.kw.includes("shell"));let o=this.V.wx&&this.V.wx.w,l=this.V.house[e]?j[this.V.house[e]].res:[],c=et(".res",n);if(!o)c.className="res",c.innerHTML="";else{let f=s.res.includes(o)||l.includes(o);c.className="res on "+(f?"ok":"bad"),c.innerHTML=Rt(f?"check":"sweat")}}stats(){let t=this.V,e=this.g;for(let u of[0,1]){let h=et(`.plate[data-h="${u}"]`,this.root);if(!h)continue;et(".php i",h).textContent=Math.max(0,t.hp[u]),et(".php",h).classList.toggle("low",t.hp[u]<=8);let d=et(".par",h);d.hidden=t.ar[u]<=0,et("i",d).textContent=t.ar[u];let p=t.wx&&t.wx.w,_=t.cloth[u]?j[t.cloth[u]].res:[];et(".pres",h).innerHTML=(p?`<em class="${_.includes(p)?"ok":"bad"}">${Rt(_.includes(p)?"check":"sweat")}</em>`:"")+_.map(m=>Rt(m,"r-"+m)).join("")}let n=this.view,s=1-n,r=e.cur===n&&!this.busy&&!e.mull,a=r?e.P[n].sun:t.sun[n],o=this.cost||0,l="",c=Math.max(t.max[n],a);for(let u=0;u<c;u++)l+=`<i class="${u<a?u>=a-o?"on will":"on":""}">${Rt("sun")}</i>`;this.H.sun.innerHTML=`<b>${a}</b><span class="pips">${l}</span><em>${Rt("deck")}${e.P[n].deck.length}</em>`,this.H.sun.setAttribute("aria-label",`\uB0B4 \uD587\uBE5B ${a}, \uB371\uC5D0 \uB0A8\uC740 \uCE74\uB4DC ${e.P[n].deck.length}\uC7A5 \uBCF4\uAE30`),this.H.foeh.innerHTML=Array.from({length:Math.min(t.hand[s],9)},()=>`<i style="background:${Nt[e.P[s].clim].color}"></i>`).join("")+`<em>${Rt("sun")}${t.sun[s]}<u>${Rt("deck")}${t.deck[s]}</u></em>`;let f=this.H.wx;if(t.wx){let u=t.wx.w;f.className="wx on w-"+u,f.innerHTML=`${Rt(u)}<b>${li[u].set}</b><span>${t.wx.left}\uCC28\uB840 \uB0A8\uC74C</span><small>${Rt(u)} \uD45C\uC2DC\uAC00 \uC5C6\uC73C\uBA74<br>\uCC28\uB840 \uB05D\uC5D0 \uD53C\uD574 1</small>`}else f.className="wx",f.innerHTML=`${Rt("clear")}<b>\uB9D1\uC74C</b>`;for(let u of[0,1])for(let h of t.B[u])this.retag(h,u)}track(){for(let[t,e]of this.tags){let n=this.b.units.get(t);if(!n)continue;let s=this.b.proj(n.position);e.style.transform=`translate(${s.x.toFixed(1)}px,${s.y.toFixed(1)}px)`}if(this.posW!==this.b.W+this.b.H*1e4){this.posW=this.b.W+this.b.H*1e4;for(let t of[0,1]){let e=et(`.plate[data-h="${t}"]`,this.root);if(!e)continue;let n=this.b.proj(this.b.heroPos(this.side(t)));e.style.left=Math.max(this.b.portrait?62:86,Math.min(this.b.W-62,n.x))+"px",e.style.top=n.y-(this.b.portrait?26:0)+"px"}}}refresh(){let t=this.g,e=t.P[this.view],n=this.mine(),s=this.H;if(!s)return;let r=this.cover;s.hand.innerHTML="",this.hov=-1;let a=e.hand.length;e.hand.forEach((u,h)=>{let d=j[u.id],p=n&&Li(t,this.view,h)&&this.allow({k:"play",i:h}),_=Ee(Qi(u.id));_.dataset.i=h,_.style.setProperty("--n",h-(a-1)/2),_.style.setProperty("--c",a),_.classList.toggle("ok",p),_.classList.toggle("combo",p&&(d.play||[]).some(m=>m[0]==="if"&&gc(t,this.view,m[1],null))),!r&&!this.known.has(u.k)&&((this.known.size||t.turn>0)&&_.classList.add("new"),this.known.add(u.k)),_.tabIndex=0,_.setAttribute("role","button"),_.setAttribute("aria-label",`${d.n}, \uD587\uBE5B ${d.cost}`),r&&(_.innerHTML=`<div class="cb" style="background:${Nt[e.clim].color}"></div>`),s.hand.append(_)}),s.hand.style.setProperty("--cnt",a);let o=Nt[e.clim].power,l=n&&Bs(t,this.view)&&this.allow({k:"pow"});s.pow.innerHTML=`<span class="pic" style="background:${Nt[e.clim].color}">${Rt({tropic:"plant",arid:"sweat",temperate:["plant","heat","nature","cold"][(Math.max(1,e.turns)-1)%4],taiga:"armor",polar:"cold",alpine:"plus"}[e.clim])}<i>2</i></span><span class="pt"><b>${o.season?Us[(Math.max(1,e.turns)-1)%4].n+"\uC758 \uD798":o.n}</b><small>${tc(e.clim,e.turns)}</small></span>`,s.pow.disabled=!l,s.pow.classList.toggle("used",e.pow);let c=n&&(e.hand.some((u,h)=>Li(t,this.view,h))||Bs(t,this.view)||e.board.some(u=>Fn(t,u)));s.end.disabled=!n||!this.allow({k:"end"});let f=n?e.board.filter(u=>Fn(t,u)).length:0;s.end.className="endb"+(n&&!c?" go":""),this.warned=0,s.undo&&(s.undo.disabled=!n||!this.undoS.length),s.hint&&(s.hint.disabled=!n),s.end.innerHTML=t.over?"\uB05D":n?"\uCC28\uB840 \uB05D\uB0B4\uAE30"+(f?`<small>\uACF5\uACA9\uD560 \uCE5C\uAD6C ${f}</small>`:""):this.o.mode==="hot"?"\u2026":"\uC0C1\uB300 \uCC28\uB840",this.rings(),n&&!c&&vt.opt.autoend&&!this.o.tut&&!this.pend&&!this.sel&&(clearTimeout(this.ae),this.ae=setTimeout(()=>{this.mine()&&!this.pend&&!this.sel&&this.g===t&&this.end(!0)},900)),this.o.tut&&this.guide(n),n&&!this.sel&&this.coach(this.o.tut?this.o.tut.line(this):this.tip(c)),this.stats()}guide(t){if(et(".spot",this.root)?.remove(),et(".finger",this.root)?.remove(),!t||this.sel)return;let e=this.o.tut.at();if(!e)return;let n=this.root.getBoundingClientRect(),s=l=>{let c=l.getBoundingClientRect();return{x:c.left-n.left,y:c.top-n.top,w:c.width,h:c.height}},r,a;if(e==="end")r=s(this.H.end),r={x:r.x+r.w/2,y:r.y+r.h/2};else if(e.startsWith("card:")){let l=this.g.P[this.view].hand.findIndex(f=>f.id===e.slice(5));if(l<0)return;let c=s(this.H.hand.children[l]);r={x:c.x+c.w/2,y:c.y+Math.min(c.h/2,60)},a={x:this.b.W/2,y:this.b.H*.56}}else{let l=this.g.P[this.view].board.find(c=>c.id==="redfox");if(!l||(r=this.b.screen(l.u,.4),a=e.endsWith("h1")?this.b.screen("h1"):this.b.screen(this.g.P[1-this.view].board[0]?.u,.4),!a))return}let o=Ee(`<div class="finger">${Rt("hand")}</div>`);o.style.left=r.x+"px",o.style.top=r.y+"px",this.root.append(o),a?o.animate([{transform:"none",offset:0},{transform:"scale(.86)",offset:.15},{transform:`translate(${a.x-r.x}px,${a.y-r.y}px) scale(.86)`,offset:.7},{transform:`translate(${a.x-r.x}px,${a.y-r.y}px)`,offset:1}],{duration:1900,iterations:1/0,easing:"ease-in-out"}):o.animate([{transform:"none"},{transform:"scale(.82)"},{transform:"none"}],{duration:900,iterations:1/0})}tip(t){let e=this.g,n=e.P[this.view];return vt.games>=3&&this.o.mode!=="hot"?"":t?n.board.some(s=>Fn(e,s))?"\uBE5B\uB098\uB294 \uCE5C\uAD6C\uB97C \uB04C\uC5B4 \uC0C1\uB300\uB97C \uACF5\uACA9\uD558\uC138\uC694.":e.weather&&!Dr(e,this.view,e.weather.w)&&n.hand.some((s,r)=>j[s.id].t==="cloth"&&j[s.id].res.includes(e.weather.w)&&Li(e,this.view,r))?`${li[e.weather.w].say}! \uC54C\uB9DE\uC740 \uC637\uC744 \uC785\uC5B4 \uBCFC\uAE4C\uC694?`:"\uBE5B\uB098\uB294 \uCE74\uB4DC\uB97C \uD310\uC73C\uB85C \uB04C\uC5B4 \uB193\uC73C\uC138\uC694.":"\uD560 \uC77C\uC744 \uB2E4 \uD588\uC5B4\uC694. \uCC28\uB840 \uB05D\uB0B4\uAE30\uB97C \uB204\uB974\uC138\uC694."}coach(t,e){let n=this.H.top;n.dataset.t!==t&&(n.dataset.t=t||"",n.innerHTML=t?Me(t):"",n.classList.toggle("on",!!t),n.classList.toggle("hot",!!e))}allow(t){return this.o.tut?this.o.tut.allow(this,t):!0}rings(t){let e=this.g,n=this.mine();for(let s of[0,1])for(let r of this.V.B[s]){let a=e.P[s].board.find(c=>c.u===r.u),o=null,l=this.tags.get(r.u);if(l?.classList.remove("eatable","aim","kill"),t){if(t.has(r.u)&&(o=zd,t.get(r.u)==="eat"?(o=Vd,l?.classList.add("eatable")):t.get(r.u)==="ally"&&(o="#6fe08a"),l?.classList.add("aim"),t.get(r.u)==="foe"&&this.sel)){let c=this.foresee(this.actOf(r.u));c&&c.get(r.u)?.dead&&l?.classList.add("kill")}}else n&&s===this.view&&a&&Fn(e,a)&&this.allow({k:"atk",u:r.u})&&(o=Bd);this.b.ring(r.u,o)}for(let s of[0,1])et(`.plate[data-h="${s}"]`,this.root)?.classList.toggle("aim",!!t&&t.has("h"+s))}actOf(t){let e=this.sel;return e?e.u!=null?{k:"atk",u:e.u,tg:t}:e.pow?{k:"pow",tg:t}:{k:"play",i:e.i,at:e.at,tg:t}:null}foresee(t){if(!t)return null;t.tg==null&&delete t.tg;let e=Ii(this.g),n=e.rng,s=pn(e,t);if(!s||e.rng!==n)return null;let r=new Map,a=o=>{let l=r.get(o);return l||r.set(o,l={d:0,up:0,dead:!1,block:!1}),l};for(let o of s)if(o.e==="hurt"){let l=a(o.u);o.n<99&&(l.d+=o.n),o.h<=0&&(l.dead=!0)}else if(o.e==="eat")a(o.d).dead=!0;else if(o.e==="poison")a(o.u).dead=!0;else if(o.e==="shell")a(o.u).block=!0;else if(o.e==="hurtH"){let l=a("h"+o.p);l.d+=o.n,o.hp<=0&&(l.dead=!0)}else o.e==="heal"?a(o.u).up+=o.n:o.e==="healH"&&(a("h"+o.p).up+=o.n);return r}omen(t){for(let[e,n]of this.tags){let s=t&&t.get(e),r=et(".fx",n);r.textContent=s?s.d?"-"+s.d:s.block?"\uB9C9\uC74C":s.up?"+"+s.up:"":"",r.className="fx"+(s&&!s.d&&s.up?" up":""),n.classList.toggle("doom",!!(s&&s.dead))}for(let e of[0,1]){let n=t&&t.get("h"+e),s=et(`.plate[data-h="${e}"]`,this.root);if(!s)continue;let r=et(".fx",s);r||(r=Ee('<span class="fx"></span>'),s.append(r)),r.innerHTML=n?n.dead?Rt("skull"):n.d?"-"+n.d:n.up?"+"+n.up:"":"",r.className="fx"+(n&&!n.d&&n.up?" up":"")}}spend(t){this.cost!==t&&(this.cost=t,this.stats())}targets(t){let e=this.g,n=new Map;if(t.u!=null){let s=e.P[e.cur].board.find(r=>r.u===t.u);for(let r of Os(e,s)){if(!this.allow({k:"atk",u:t.u,tg:r}))continue;let a=typeof r=="number"&&e.P[1-e.cur].board.find(o=>o.u===r);n.set(r,a&&ci(s,a)?"eat":"foe")}}else{let s=t.pow?Yn(e,e.cur,ls(e,e.cur)):Yn(e,e.cur,j[e.P[e.cur].hand[t.i].id].play);for(let r of s||[]){let a=typeof r=="string"?+r[1]:In(e,r)[1];n.set(r,a===e.cur?"ally":"foe")}}return n}clear(){this.sel=null,this.o.tut&&this.guide(this.mine()),this.H.pre.innerHTML="",this.H.pre.className="preview",this.arrow(null),this.omen(null),this.spend(0),this.gap(-1),this.tipOff(),[...this.H.hand.children].forEach(t=>t.classList.remove("sel","drag")),this.rings(),this.mine()&&this.coach(this.o.tut?this.o.tut.line(this):"")}pickCard(t){let e=this.g,n=e.P[this.view].hand[t].id,s=j[n],r=this.mine()&&Li(e,this.view,t)&&this.allow({k:"play",i:t});this.clear(),wt("pick");let a=r&&this.needs(t)?this.targets({i:t}):null,o=a&&a.size&&!rn(s.t);this.sel={i:t,id:n,need:o,ok:r},this.hover(-1),r&&(this.spend(s.cost),o||this.omen(this.foresee({k:"play",i:t}))),this.H.hand.children[t].classList.add("sel"),et(".finger",this.root)?.remove();let l="";r||(l=this.mine()?s.cost>e.P[this.view].sun?`\uD587\uBE5B\uC774 ${s.cost-e.P[this.view].sun} \uBAA8\uC790\uB77C\uC694.`:rn(s.t)&&e.P[this.view].board.length>=Kt.board?"\uD310\uC774 \uAC00\uB4DD \uCC3C\uC5B4\uC694.":"\uC9C0\uAE08\uC740 \uC4F8 \uACF3\uC774 \uC5C6\uC5B4\uC694.":"\uC9C0\uAE08\uC740 \uC0C1\uB300 \uCC28\uB840\uC608\uC694."),this.H.pre.innerHTML=ts(n)+(r?o?'<p class="pw">\uBE5B\uB098\uB294 \uB300\uC0C1\uC744 \uB204\uB974\uC138\uC694</p>':'<button class="btn main playb">\uB0B4\uAE30</button>':`<p class="pw no">${l}</p>`),this.H.pre.className="preview on",o&&(this.rings(a),this.coach("\uB204\uAD6C\uC5D0\uAC8C \uC4F8\uAE4C\uC694? \uBE5B\uB098\uB294 \uB300\uC0C1\uC744 \uB204\uB974\uC138\uC694.",!0))}needs(t){let e=j[this.g.P[this.view].hand[t].id];return!!mc(e.play)}pickUnit(t){this.clear(),this.sel={u:t},et(".finger",this.root)?.remove(),this.b.hop(t),wt("pick"),this.rings(this.targets({u:t})),this.b.ring(t,Bd);let e=[...this.targets({u:t}).values()].includes("eat");this.coach(this.o.tut?this.o.tut.line(this):e?"\uB0E0! \uD45C\uC2DC\uAC00 \uC788\uB294 \uC0C1\uB300\uB294 \uD55C\uC785\uC5D0 \uBA39\uC744 \uC218 \uC788\uC5B4\uC694.":ka(this.g,1-this.g.cur).length?"\uC9C0\uD0B4\uC774\uBD80\uD130 \uACF5\uACA9\uD574\uC57C \uD574\uC694.":"\uACF5\uACA9\uD560 \uC0C1\uB300\uB97C \uB204\uB974\uC138\uC694.",!0)}async commit(t,e){let n=j[this.g.P[this.view].hand[t].id];if(rn(n.t)&&this.needs(t)){let s=this.targets({i:t});if(s.size){this.clear(),this.sel={i:t,at:e,need:!0,late:!0},this.H.hand.children[t].classList.add("sel"),this.rings(s),this.coach(`${n.n}\uC758 \uD798\uC744 \uB204\uAD6C\uC5D0\uAC8C \uC4F8\uAE4C\uC694?`,!0);return}}this.clear(),this.do({k:"play",i:t,at:e})}hitTarget(t){let e=this.sel;if(!e||t==null)return!1;if(e.u!=null){if(!this.targets({u:e.u}).has(t)){let s=typeof t=="number"&&In(this.g,t);return s&&s[1]!==this.g.cur&&ka(this.g,s[1]).length?(this.coach("\uC9C0\uD0B4\uC774\uAC00 \uB9C9\uACE0 \uC788\uC5B4\uC694. \uC9C0\uD0B4\uC774\uBD80\uD130 \uACF5\uACA9\uD558\uC138\uC694.",!0),wt("no"),!0):s&&s[0]?.kw.includes("hide")&&s[1]!==this.g.cur?(this.coach("\uC228\uC5B4 \uC788\uC5B4\uC11C \uACE0\uB97C \uC218 \uC5C6\uC5B4\uC694.",!0),wt("no"),!0):!1}let n=e.u;return this.clear(),this.do({k:"atk",u:n,tg:t}),!0}return e.need&&this.targets(e.pow?{pow:1}:{i:e.i}).has(t)?(this.clear(),this.do(e.pow?{k:"pow",tg:t}:{k:"play",i:e.i,at:e.at,tg:t}),!0):!1}power(){if(!this.mine()||!Bs(this.g,this.view))return;Yn(this.g,this.view,ls(this.g,this.view))?(this.clear(),this.sel={pow:1,need:!0},this.rings(this.targets({pow:1})),this.coach("\uB204\uAD6C\uC5D0\uAC8C \uC4F8\uAE4C\uC694?",!0)):(this.clear(),this.do({k:"pow"}))}gap(t){this.gapI===t||this.gapI==null&&t<0||(this.gapI=t,this.b.order(0,this.V.B[this.view].map(e=>e.u),t))}handGeo(){let t=this.g.P[this.view].hand.length,e=parseFloat(getComputedStyle(this.H.hand).fontSize),n=this.b.portrait;return{n:t,fs:e,sp:n?Math.min(10,36/t)*e:Math.min(12.4,74/t)*e,top:this.b.H-(n?80+19.8*e:15.6*e),bot:this.b.H-(n?80:0)}}handAt(t,e){let n=this.handGeo();if(!n.n||e<n.top||e>n.bot)return-1;let s=Math.round((t-this.b.W/2)/n.sp+(n.n-1)/2);if(s<0||s>=n.n){let r=s<0?0:n.n-1,a=this.b.W/2+(r-(n.n-1)/2)*n.sp;return Math.abs(t-a)<7.2*n.fs?r:-1}return Math.abs(t-(this.b.W/2+(s-(n.n-1)/2)*n.sp))<7.2*n.fs?s:-1}hover(t){if(this.sel&&this.sel.i===t&&(t=-1),this.hov===t)return;this.hov=t;let e=[...this.H.hand.children];if(e.forEach((n,s)=>{n.classList.toggle("hov",s===t),n.style.setProperty("--push",t<0||s===t?0:(s<t?-1:1)*Math.max(0,2.6-Math.abs(s-t)*.8))}),t>=0){let n=this.g.P[this.view].hand[t],s=e[t]?.classList.contains("ok");this.sel||this.spend(s?j[n.id].cost:0)}else this.sel||this.spend(0)}tipOn(t,e,n,s){let r=this.H.tip;if(!r||!this.H.info.hidden)return;let a=t+(n?n.u:"");r.dataset.k!==a&&(r.dataset.k=a,r.innerHTML=ts(t,!0)),r.classList.toggle("left",e>this.b.W*.5),r.hidden=!1}tipOff(){clearTimeout(this.tt),this.ttk=null,this.H?.tip&&(this.H.tip.hidden=!0)}over(t,e){let n=t==null?null:String(t);this.ttk!==n&&(this.tipOff(),n!=null&&(this.ttk=n,this.tt=setTimeout(()=>{if(!(this.dead||!this.H))if(typeof t=="number"){let[s,r]=this.find(t);s&&this.tipOn(s.id,e,s,r)}else{let s=+t[1]==0?this.view:1-this.view,r=t[0]==="b"?this.V.house[s]:this.V.cloth[s];r&&this.tipOn(r,e)}},380)))}bind(){let t=this.root,e=new AbortController;this.ab=e;let n=(u,h,d)=>t.addEventListener(u,h,{signal:e.signal,...d}),s=null,r=0,a={t:0,i:-1},o=u=>{let h=t.getBoundingClientRect();return[u.clientX-h.left,u.clientY-h.top]},l=u=>this.H.hand.children[u],c=u=>{let h=this.handGeo();return{x:this.b.W/2+(u-(h.n-1)/2)*h.sp,y:h.top+24}},f=()=>{clearTimeout(r),s=null,t.classList.remove("drop"),this.clear(),this.hover(-1)};n("contextmenu",u=>u.preventDefault()),n("pointerdown",u=>{if(this.g.cur!==this.view&&this.o.mode==="ai"&&(this.hurry=!0),u.target.closest(".menu")){this.app.battleMenu(this);return}if(u.target.closest(".info")){this.H.info.hidden=!0;return}if(this.H.info.hidden=!0,this.tipOff(),u.target.closest(".says")||et(".says",t)?.remove(),u.target.closest(".logs")){this.openLog();return}if(u.target.closest(".playb")){let _=this.sel;_&&_.ok&&this.commit(_.i);return}if(u.target.closest("button")||u.target.closest(".vs,.pass,.mull"))return;let[h,d]=o(u),p=this.handAt(h,d);if(u.button===2){if(s||this.sel){let _=this.b.pick(h,d);if(!s&&this.sel&&this.mine()&&p<0&&this.hitTarget(_))return;f();return}if(p>=0){this.info(this.g.P[this.view].hand[p].id);return}this.look(this.b.pick(h,d));return}if(!(this.cover||s)){if(p>=0)s={kind:"card",i:p,x:h,y:d,el:l(p),mv:!1,touch:u.pointerType==="touch",was:this.sel&&this.sel.i===p},s.touch&&this.hover(p);else{let _=this.b.pick(h,d);if(this.sel&&this.mine()&&this.hitTarget(_))return;let m=typeof _=="number"&&this.g.P[this.view].board.find(g=>g.u===_);s={kind:"board",t:_,x:h,y:d,mv:!1,own:m&&this.mine()&&Fn(this.g,m)&&this.allow({k:"atk",u:_}),cs:this.sel&&this.sel.ok&&!this.sel.need&&this.b.overMine(d)&&typeof _!="number"?this.sel:null}}try{t.setPointerCapture(u.pointerId)}catch{}clearTimeout(r),r=setTimeout(()=>{if(s&&!s.mv&&!s.slid){let _=s;s=null,this.hover(-1),_.kind==="card"?this.info(this.g.P[this.view].hand[_.i]?.id):this.look(_.t)}},520)}}),n("pointermove",u=>{let[h,d]=o(u);if(!s){if(u.pointerType==="touch"||this.cover)return;if(u.target.closest("button,.info,.logs,.mull,.vs,.pass")){this.hover(-1),this.over(null);return}let p=this.handAt(h,d);if(this.hover(p),p>=0){this.over(null);return}let _=this.b.pick(h,d);if(this.over(this.sel?null:_,h),this.sel&&this.mine()&&(this.sel.u!=null||this.sel.need)){let m=this.targets(this.sel.u!=null?{u:this.sel.u}:this.sel.pow?{pow:1}:{i:this.sel.i});this.omen(m.has(_)?this.foresee(this.actOf(_)):null);let g=this.sel.u!=null?this.b.screen(this.sel.u,.5):this.sel.pow?null:c(this.sel.i);g&&this.arrow(g,{x:h,y:d},m.get(_)||null)}return}if(s.kind==="card"&&s.touch&&!s.mv){let p=this.handAt(h,d);if(p>=0&&Math.abs(d-s.y)<46){Math.abs(h-s.x)>12&&(s.slid=!0,clearTimeout(r)),p!==s.i&&(s.i=p,s.el=l(p),s.was=!1),this.hover(p);return}}if(!(!s.mv&&Math.hypot(h-s.x,d-s.y)<9)){if(!s.mv)if(s.mv=!0,clearTimeout(r),this.tipOff(),s.kind==="card"){let p=this.g.P[this.view].hand[s.i]?.id,_=p&&this.mine()&&Li(this.g,this.view,s.i)&&this.allow({k:"play",i:s.i});if(this.hover(-1),!_){let g=s.i;s=null,p&&(this.pickCard(g),wt("no"));return}this.clear(),this.sel={i:s.i,need:!1};let m=j[p];this.spend(m.cost),s.aim=!rn(m.t)&&this.needs(s.i),s.unit=rn(m.t),s.el=l(s.i),s.el.classList.add(s.aim?"sel":"drag"),wt("pick"),s.aim&&(this.sel.need=!0,this.rings(this.targets({i:s.i})))}else if(s.own)this.pickUnit(s.t);else{s=null;return}if(s.kind==="card"&&!s.aim){let p=c(s.i),_=this.b.overMine(d);s.el.style.setProperty("--dx",h-p.x+"px"),s.el.style.setProperty("--dy",d-p.y-40+"px"),t.classList.toggle("drop",_),s.unit&&this.gap(_?this.b.indexAt(h,this.V.B[this.view].length):-1),_!==s.on&&(s.on=_,this.omen(_&&!this.needs(s.i)?this.foresee({k:"play",i:s.i}):null))}else{let p=this.b.pick(h,d),_=this.targets(s.kind==="card"?{i:s.i}:{u:s.t}),m=s.kind==="card"?c(s.i):this.b.screen(s.t,.5);this.arrow(m,{x:h,y:d},_.has(p)?_.get(p):null),s.tg!==p&&(s.tg=p,this.omen(_.has(p)?this.foresee(this.actOf(p)):null))}}}),n("pointerup",u=>{if(clearTimeout(r),!s)return;let h=s,[d,p]=o(u);if(s=null,this.arrow(null),t.classList.remove("drop"),h.kind==="card"){if(h.mv){h.aim?this.hitTarget(this.b.pick(d,p))||this.clear():(h.el.style.removeProperty("--dx"),h.el.style.removeProperty("--dy"),this.b.overMine(p)?this.commit(h.i,this.b.indexAt(d,this.V.B[this.view].length)):this.clear());return}h.touch&&this.hover(-1);let _=performance.now(),m=a.i===h.i&&_-a.t<420;a={t:_,i:h.i},h.was&&this.sel?m&&this.sel.ok&&!this.sel.need?this.commit(h.i):this.clear():this.pickCard(h.i);return}if(h.mv){this.hitTarget(this.b.pick(d,p))||this.clear();return}if(h.cs){this.commit(h.cs.i);return}if(h.own){this.sel&&this.sel.u===h.t?this.clear():this.pickUnit(h.t);return}if(this.sel){this.clear();return}this.look(h.t)}),n("pointercancel",f),n("pointerleave",()=>{s||(this.hover(-1),this.over(null))}),n("click",u=>{let h=d=>u.target.closest(d);h(".endb")?this.end():h(".powb")?this.power():h(".undob")?this.undo():h(".hintb")?this.hint():h(".sun")?this.openDeck():h(".talkb")?this.openSay():h(".says button")&&this.say(+h(".says button").dataset.s)}),n("keydown",u=>{let h=u.target.closest(".hand .card");if(h&&(u.key==="Enter"||u.key===" ")){u.preventDefault(),u.stopPropagation();let d=+h.dataset.i;this.sel&&this.sel.i===d&&this.sel.ok&&!this.sel.need?this.commit(d):this.pickCard(d)}}),addEventListener("keydown",u=>{if(!this.H||this.dead||u.ctrlKey||u.metaKey||u.altKey||u.repeat||et(".ov.md")||/INPUT|TEXTAREA|SELECT/.test(u.target.tagName))return;if(this.mullEl){u.key==="Enter"&&u.target.tagName!=="BUTTON"?et("[data-a]",this.mullEl).click():/^[1-5]$/.test(u.key)&&wi("[data-i]",this.mullEl)[+u.key-1]?.click();return}if(u.key==="Escape"){!this.H.info.hidden||this.sel?(this.H.info.hidden=!0,f()):this.app.battleMenu(this);return}let h=u.target.tagName==="BUTTON",d={KeyE:()=>this.end(),KeyQ:()=>this.power(),KeyZ:()=>this.undo(),KeyH:()=>this.hint(),KeyL:()=>this.openLog(),KeyD:()=>this.openDeck()}[u.code];if(d){d();return}if(u.key===" "&&!h&&(u.preventDefault(),this.end()),/^[1-9]$/.test(u.key)){let p=+u.key-1;if(p>=this.g.P[this.view].hand.length)return;this.sel&&this.sel.i===p&&this.sel.ok&&!this.sel.need?this.commit(p):this.pickCard(p)}},{signal:e.signal})}look(t){if(t!=null)if(typeof t=="number"){let[e,n]=this.find(t);e&&this.info(e.id,e,n)}else if(t[0]==="b"){let e=+t[1]==0?this.view:1-this.view;this.V.house[e]&&this.info(this.V.house[e])}else{let e=+t[1]==0?this.view:1-this.view;this.V.cloth[e]?this.info(this.V.cloth[e]):this.coach(`${this.g.P[e].name}: \uC544\uC9C1 \uC785\uC740 \uC637\uC774 \uC5C6\uC5B4\uC694.`)}}info(t,e,n){if(!t)return;let s="";if(e){let r=this.g,a=r.P[n].board.find(l=>l.u===e.u),o=[];a&&n===r.cur&&n===this.view&&e.a>0&&(a.fz?o.push("\uB208\uC5D0 \uAC07\uD600 \uC774\uBC88 \uCC28\uB840\uC5D0\uB294 \uACF5\uACA9\uD560 \uC218 \uC5C6\uC5B4\uC694."):a.done?o.push("\uC774\uBC88 \uCC28\uB840\uC5D0 \uC774\uBBF8 \uACF5\uACA9\uD588\uC5B4\uC694."):a.sick&&!a.kw.includes("rush")&&o.push("\uB2E4\uC74C \uCC28\uB840\uBD80\uD130 \uACF5\uACA9\uD560 \uC218 \uC788\uC5B4\uC694.")),e.a<=0&&o.push("\uC2DD\uBB3C\uACFC \uADE0\uB958\uB294 \uACF5\uACA9\uD558\uC9C0 \uC54A\uC544\uC694."),s=o.map(l=>`<p class="pw no">${l}</p>`).join("")}this.H.info.innerHTML=ts(t,!0)+s,this.H.info.hidden=!1,wt("tap")}arrow(t,e,n){let s=this.H.svg;if(!t){s.classList.remove("on");return}s.classList.add("on"),s.setAttribute("viewBox",`0 0 ${this.b.W} ${this.b.H}`);let r=e.x-t.x,a=e.y-t.y,o=Math.hypot(r,a)||1,l=(t.x+e.x)/2-a*.12,c=(t.y+e.y)/2-Math.min(60,o*.25),f=Math.atan2(e.y-c,e.x-l),u=Math.cos(f),h=Math.sin(f),d={x:e.x-u*16,y:e.y-h*16},p=n==="eat"?Vd:n==="ally"?"#4fc470":n?zd:"#ffffff";et(".ab",s).setAttribute("d",`M${t.x} ${t.y}Q${l} ${c} ${d.x} ${d.y}`),et(".ab",s).style.stroke=p,et(".ah",s).setAttribute("d",`M${e.x+u*8} ${e.y+h*8}L${d.x-h*17} ${d.y+u*17}L${d.x+h*17} ${d.y-u*17}Z`),et(".ah",s).style.fill=p}end(t){if(!this.mine()||!this.allow({k:"end"}))return;let e=this.g.P[this.view].board.filter(n=>Fn(this.g,n)).length;if(!t&&e&&!this.o.tut&&performance.now()-this.warned>3200){this.warned=performance.now(),wt("no"),this.H.end.classList.add("ask"),this.H.end.innerHTML="\uC815\uB9D0 \uB05D\uB0BC\uAE4C\uC694?<small>\uD55C \uBC88 \uB354 \uB204\uB974\uBA74 \uB05D\uB098\uC694</small>",clearTimeout(this.wt),this.wt=setTimeout(()=>{this.H&&this.warned&&this.refresh()},3200);return}this.clear(),this.do({k:"end"})}async do(t,e){let n=this.g;if(!e&&t.k!=="quit"&&!this.mine())return;if(t.at==null&&delete t.at,t.tg==null&&delete t.tg,t.k!=="quit"&&!zs(n,t)){this.refresh();return}clearTimeout(this.ae);let s=n.cur,r=e||t.k==="end"||t.k==="quit"||!!this.o.tut,a=s!==this.view||e;if(r&&(this.busy=!0,this.H.end.disabled=!0),e&&(await this.chain,this.dead||this.g!==n)||(this.o.net&&!e&&t.k!=="quit"&&this.o.net.send(t),a&&t.k==="play"&&this.o.mode!=="hot"&&await this.reveal(n.P[s].hand[t.i].id),this.dead))return;let o=n.rng,l=!e&&!this.o.net&&!this.o.tut&&t.k!=="end"?Ii(n):null,c=this.note(t,s);(!e||t.k!=="end")&&(this.sel=null);let f=pn(n,t)||[];c&&(this.log.push(c),this.drawLog()),l&&n.rng===o&&!f.some(h=>h.e==="draw"||h.e==="burn"||h.e==="tired"||h.e==="over")?this.undoS.push(l):this.undoS=[],this.clear(),this.refresh(),r&&(this.H.end.disabled=!0),this.pend++;let u=this.chain.then(()=>this.dead?null:this.show(f));if(this.chain=u.catch(h=>console.error(h)),await this.chain,this.pend--,!(this.dead||this.g!==n)&&!this.pend){if(this.sync(),r&&(this.busy=!1),this.o.tut?.did(this,t),n.over)return this.finish();this.o.mode==="hot"&&n.cur!==this.view&&await this.pass(),!this.dead&&(n.cur===this.view&&(this.hurry=!1),this.refresh(),this.store(),r&&this.next())}}store(){let t=this.o;t.tut||t.net||this.dead||this.g.over||es({at:Date.now(),g:{...this.g,ev:[]},log:this.log.slice(-40),o:{mode:t.mode,level:t.level,me:t.me,clims:t.clims,names:t.names}})}sync(){let t=this.g;for(let e of[0,1]){let n=this.V.B[e].map(r=>r.u).join(),s=t.P[e].board.map(r=>r.u).join();if(n!==s){window.__resync=(window.__resync||0)+1,this.rebuild();return}}this.snap();for(let e of[0,1])for(let n of this.V.B[e])this.retag(n,e),this.b.freeze(n.u,n.fz);this.stats()}rebuild(){this.b.reset(),this.snap();for(let t of[0,1])this.b.hero(this.side(t),this.g.P[t].cloth,!0);this.draw()}async undo(){!this.mine()||!this.undoS.length||(this.clear(),this.busy=!0,await this.chain,!this.dead&&(this.g=this.undoS.pop(),this.g.ev=[],this.log.pop(),this.drawLog(),this.known=new Set(this.g.P[this.view].hand.map(t=>t.k)),wt("draw"),this.rebuild(),this.busy=!1,this.refresh(),this.store()))}hint(){if(!this.mine()||this.o.mode!=="ai")return;this.clear();let t=this.g,e=Qh(t,"normal"),n=t.P[this.view],s=l=>typeof l=="string"?+l[1]===this.view?"\uB098":"\uC0C1\uB300 \uD0D0\uD5D8\uAC00":j[In(t,l)[0].id].n;wt("buff");let r,a=l=>typeof l=="string"?this.b.screen(l,.6):this.b.screen(l,.5);if(e.k==="end")r="\uD560 \uB9CC\uD55C \uC77C\uC740 \uB2E4 \uD588\uC5B4\uC694. \uCC28\uB840\uB97C \uB05D\uB0B4\uB3C4 \uC88B\uC544\uC694.";else if(e.k==="pow")r=e.tg!=null?`\uD0D0\uD5D8\uAC00\uC758 \uD798\uC744 ${s(e.tg)}\uC5D0\uAC8C \uC368 \uBCF4\uBA74 \uC5B4\uB54C\uC694?`:"\uD0D0\uD5D8\uAC00\uC758 \uD798\uC744 \uC368 \uBCF4\uBA74 \uC5B4\uB54C\uC694?",this.H.pow.classList.add("tipd"),setTimeout(()=>this.H?.pow.classList.remove("tipd"),2600);else if(e.k==="play"){let l=n.hand[e.i].id;r=e.tg!=null&&!rn(j[l].t)?`${He(j[l].n,"\uC744/\uB97C")} ${s(e.tg)}\uC5D0\uAC8C \uC368 \uBCF4\uBA74 \uC5B4\uB54C\uC694?`:`${He(j[l].n,"\uC744/\uB97C")} \uB0B4 \uBCF4\uBA74 \uC5B4\uB54C\uC694?`,this.H.hand.children[e.i]?.classList.add("tipd"),setTimeout(()=>et(".hand .tipd",this.root)?.classList.remove("tipd"),2600)}else{let l=typeof e.tg=="number"&&In(t,e.tg)[0],c=In(t,e.u)[0];r=`${He(j[c.id].n,"\uC73C\uB85C/\uB85C")} ${He(s(e.tg),"\uC744/\uB97C")} ${l&&ci(c,l)?"\uC7A1\uC544\uBA39\uC5B4":"\uACF5\uACA9\uD574"} \uBCF4\uBA74 \uC5B4\uB54C\uC694?`,this.arrow(a(e.u),a(e.tg),l&&ci(c,l)?"eat":"foe"),clearTimeout(this.ht),this.ht=setTimeout(()=>{this.H&&!this.sel&&this.arrow(null)},2600)}let o=tu(t,e);this.coach(r+(o?" "+o:""),!0)}note(t,e){let n=this.g,s=n.P[e],r=a=>a==null?null:typeof a=="string"?a:In(n,a)[0]?.id;if(t.k==="play"){let a=s.hand[t.i]?.id;return{p:e,c:a,t:r(t.tg),tp:typeof t.tg=="number"?In(n,t.tg)[1]:null,k:"play",n:s.turns}}if(t.k==="atk"){let a=In(n,t.u)[0],o=typeof t.tg=="number"&&In(n,t.tg)[0];return{p:e,c:a.id,t:r(t.tg),tp:1-e,k:o&&ci(a,o)?"eat":"atk",n:s.turns}}return t.k==="pow"?{p:e,c:null,t:r(t.tg),k:"pow",n:s.turns}:null}logText(t){let e=this.g.P.map(s=>s.name),n=t.t==null?"":t.t[0]==="h"&&t.t.length===2?e[+t.t[1]]:j[t.t].n;return t.k==="play"?n?`${j[t.c].n} \u2192 ${n}`:`${He(j[t.c].n,"\uC744/\uB97C")} \uB0C4`:t.k==="eat"?`${He(j[t.c].n,"\uC774/\uAC00")} ${He(n,"\uC744/\uB97C")} \uC7A1\uC544\uBA39\uC74C`:t.k==="atk"?`${He(j[t.c].n,"\uC774/\uAC00")} ${He(n,"\uC744/\uB97C")} \uACF5\uACA9`:`\uD0D0\uD5D8\uAC00\uC758 \uD798${n?" \u2192 "+n:""}`}drawLog(){let t=this.H?.log;if(!t)return;let e=this.log.slice(-6);t.innerHTML=e.map(n=>`<i class="${n.p===this.view?"m":"f"}">${n.c?`<img src="${cn(n.c)}" alt="">`:Rt("sun")}${n.k==="eat"?`<b>${Rt("meat")}</b>`:n.k==="atk"?`<b>${Rt("atk")}</b>`:""}</i>`).join(""),t.hidden=!e.length}openLog(){wt("tap"),this.app.modal(`<h2>\uC9C0\uAE08\uAE4C\uC9C0\uC758 \uAE30\uB85D</h2><ol class="lg">${this.log.length?this.log.slice(-40).reverse().map(t=>`<li class="${t.p===this.view?"m":"f"}">${t.c?`<img src="${cn(t.c)}" alt="">`:`<s>${Rt("sun")}</s>`}<span><small>${Me(this.g.P[t.p].name)}, ${t.n}\uBC88\uC9F8 \uCC28\uB840</small>${Me(this.logText(t))}</span></li>`).join(""):"<li>\uC544\uC9C1 \uC544\uBB34 \uC77C\uB3C4 \uC5C6\uC5C8\uC5B4\uC694.</li>"}</ol><button class="btn main" data-a="x">\uB2EB\uAE30</button>`)}openDeck(){if(this.cover)return;wt("tap");let t=this.g.P[this.view].deck,e={};t.forEach(s=>e[s]=(e[s]||0)+1);let n=Object.keys(e).sort((s,r)=>j[s].cost-j[r].cost);this.app.modal(`<h2>\uB371\uC5D0 \uB0A8\uC740 \uCE74\uB4DC ${t.length}\uC7A5</h2><p>\uB098\uC62C \uCC28\uB840\uB294 \uC544\uBB34\uB3C4 \uBAB0\uB77C\uC694.</p><ol class="lg dk2">${n.map(s=>`<li><img src="${cn(s)}" alt=""><span><small>\uD587\uBE5B ${j[s].cost}</small>${j[s].n}</span><b>${e[s]>1?"\xD72":""}</b></li>`).join("")}</ol><button class="btn main" data-a="x">\uB2EB\uAE30</button>`)}openSay(){if(et(".says",this.root))return;wt("tap");let t=Ee(`<div class="says">${oc.map((e,n)=>`<button data-s="${n}">${e}</button>`).join("")}</div>`);this.root.append(t)}say(t){et(".says",this.root)?.remove(),!(performance.now()-(this.sayT||-9e9)<2500)&&(this.sayT=performance.now(),this.bubble(0,oc[t]),wt("pick"),this.o.net?this.o.net.say(t):t<3&&setTimeout(()=>{!this.dead&&this.H&&this.bubble(1,t?"\uACE0\uB9C8\uC6CC!":"\uC548\uB155!")},1100))}heard(t){!vt.mute&&oc[t]&&this.H&&(this.bubble(1,oc[t]),wt("pick"))}async next(){if(this.dead||this.g.over){this.g.over&&!this.done&&this.finish();return}let t=this.g;if(this.o.tut&&t.cur!==this.view){let e=this.o.tut.foe(this);await ai(700),this.dead||this.do(e,!0);return}if(this.o.mode==="ai"&&t.cur!==this.view){if(this.coach(""),await ai(620*this.pace()),this.dead)return;let e=Qh(t,this.o.level),n=tu(t,e);return n&&this.bubble(1,n),this.dead||t.over?void 0:(await ai(n?420*this.pace():40),this.do(e,!0))}this.o.net&&this.o.net.pump()}pace(){return this.hurry?.22:vt.opt.fast?.5:1}bubble(t,e){let n=this.b.screen("h"+t),s=Ee(`<div class="bub">${Me(e)}</div>`);et(`.bub[data-s="${t}"]`,this.H.fly)?.remove(),s.dataset.s=t,s.style.left=Math.max(90,Math.min(this.b.W-90,n.x))+"px",s.style.top=Math.max(60,n.y-(this.b.portrait?40:70))+"px",this.H.fly.append(s),setTimeout(()=>s.remove(),2100)}async cover1(t,e){this.cover=!0,this.refresh();let n=this.g.P[t],s=Ee(`<div class="pass" style="--c:${Nt[n.clim].color}"><b>${Me(n.name)}\uC758 \uCC28\uB840</b><p>${e}</p><button class="btn main">\uB0B4 \uCE74\uB4DC \uBCF4\uAE30</button></div>`);this.root.append(s),await new Promise(r=>et("button",s).onclick=r),wt("tap"),this.cover=!1,this.view!==t?this.reseat(t):(s.remove(),this.refresh())}reseat(t){this.view=t,this.b.reset(),this.root.innerHTML=this.html(),this.grab(),this.posW=0,this.known=new Set(this.g.P[t].hand.map(e=>e.k)),this.snap(),this.b.scene(this.g.P[t].clim,this.g.P[1-t].clim);for(let e of[0,1])this.b.hero(this.side(e),this.g.P[e].cloth,!0);this.draw(),this.app.resize()}async pass(){let t=this.g.P[this.g.cur];await this.cover1(this.g.cur,`${He(t.name,"\uC774/\uAC00")} \uD654\uBA74\uC744 \uBCFC \uC218 \uC788\uAC8C \uAE30\uAE30\uB97C \uB118\uACA8 \uC8FC\uC138\uC694.`)}async reveal(t){let e=Ee(`<div class="rev">${ts(t)}</div>`);this.H.fly.append(e),wt("draw");let n=performance.now();for(;performance.now()-n<1150*this.pace();)await ai(40);e.classList.add("out"),setTimeout(()=>e.remove(),250)}pop(t,e,n){let s=this.b.screen(t,.6);if(!s)return;let r=Ee(`<div class="pop ${n}">${e}</div>`);r.style.left=s.x+"px",r.style.top=s.y+"px",this.H.fly.append(r),setTimeout(()=>r.remove(),1e3)}async show(t){let e=n=>(this.b.speed=1/this.pace(),ai(n*this.pace()));this.b.speed=1/this.pace();for(let n=0;n<t.length;n++){if(this.dead)return;let s=t[n],r=this.V,a=s.p!=null?this.side(s.p):0,o="h"+a;switch(s.e){case"turn":{if(r.sun[s.p]=s.sun,r.max[s.p]=Math.max(r.max[s.p]*0+s.sun,0),this.stats(),wt(s.p===this.view?"turn":"foe"),s.p===this.view&&this.o.mode!=="hot"){let l=Ee('<div class="ban">\uB0B4 \uCC28\uB840</div>');this.H.fly.append(l),setTimeout(()=>l.remove(),1e3),await e(560)}else await e(240);break}case"draw":r.hand[s.p]++,r.deck[s.p]--,s.p===this.view?(this.stats(),wt("draw"),await e(140)):(this.stats(),await e(60));break;case"burn":this.coach(`\uC190\uC774 \uAC00\uB4DD \uCC28\uC11C ${He(j[s.id].n,"\uC774/\uAC00")} \uC0AC\uB77C\uC84C\uC5B4\uC694.`),await e(500);break;case"tired":this.coach(`${this.g.P[s.p].name}: \uB371\uC774 \uBE44\uC5B4\uC11C \uC9C0\uCCE4\uC5B4\uC694.`),await e(420);break;case"play":r.sun[s.p]=s.sun,r.hand[s.p]=Math.max(0,r.hand[s.p]-1),this.stats();break;case"power":r.sun[s.p]=s.sun,this.stats(),wt("buff"),await e(120);break;case"summon":{let l={u:s.u,id:s.id,a:s.a,h:s.h,m:s.h,kw:s.kw,fz:!1};r.B[s.p].splice(Math.min(s.at,r.B[s.p].length),0,l),this.b.addUnit(s.u,s.id,a,!0),this.tag(l,s.p),this.b.order(a,r.B[s.p].map(c=>c.u)),await e(330),wt("place"),await e(130);break}case"cloth":r.cloth[s.p]=s.id,r.ar[s.p]=s.armor,this.b.hero(a,s.id),wt("cloth"),this.pop(o,`+${j[s.id].armor}`,"arm"),this.stats(),await e(430);break;case"house":r.house[s.p]=s.id,this.b.house(a,s.id),wt("house"),this.stats(),await e(430);break;case"houseProc":await e(60);break;case"armor":r.ar[s.p]=s.armor,this.pop(o,`+${s.n}`,"arm"),wt("armor"),this.stats(),await e(200);break;case"sun":r.sun[s.p]=s.sun,this.pop(o,"\uD587\uBE5B!","sunp"),this.stats(),await e(200);break;case"atk":{let l=typeof s.tg=="string"?this.b.heroPos(this.side(+s.tg[1])):this.b.at(s.tg);if(!l)break;if(s.show){let[u,h]=this.find(s.u);u&&(u.kw=u.kw.filter(d=>d!=="hide"),this.retag(u,h))}let c,f=new Promise(u=>c=u);this.moving=this.b.attack(s.u,l,c,s.eat),await f,wt(s.eat?"eat":"hit"),s.eat||this.b.shakeCam(.06);break}case"eat":{this.pop(s.d,"\uB0E0!","yum"),await e(260);break}case"hurt":{let[l,c]=this.find(s.u);if(!l)break;l.h=s.h,s.n<99&&this.pop(s.u,`-${s.n}`,s.src==="wx"?"wxh":""),this.b.shake(s.u),(s.src==="fx"||s.src==="wx")&&wt("hit"),this.retag(l,c),t[n+1]?.e!=="hurt"&&await e(210);break}case"shell":{let[l,c]=this.find(s.u);l&&(l.kw=l.kw.filter(f=>f!=="shell"),this.retag(l,c)),this.pop(s.u,"\uB9C9\uC74C!","arm"),wt("shell"),await e(200);break}case"poison":this.pop(s.u,"\uB3C5!","poi"),wt("poison"),await e(220);break;case"heal":{let[l,c]=this.find(s.u);l&&(l.h=s.h,this.retag(l,c)),this.pop(s.u,`+${s.n}`,"hea"),t[n+1]?.e!=="heal"&&(wt("heal"),await e(190));break}case"healH":r.hp[s.p]=s.hp,this.pop(o,`+${s.n}`,"hea"),wt("heal"),this.stats(),await e(190);break;case"buff":{let[l,c]=this.find(s.u);l&&(l.a=s.na,l.h=s.nh,l.m+=s.h,this.retag(l,c)),this.pop(s.u,(s.a?`+${s.a}`:"")+(s.a&&s.h?" / ":"")+(s.h?`+${s.h}`:""),s.a?"buf":"hea"),this.b.hop(s.u),t[n+1]?.e!=="buff"&&(wt("buff"),await e(210));break}case"freeze":{let[l]=this.find(s.u);l&&(l.fz=!0),this.b.freeze(s.u,!0),this.pop(s.u,"\uB208\uC5D0 \uAC07\uD798","ice"),t[n+1]?.e!=="freeze"&&(wt("snow"),await e(260));break}case"thaw":{let[l]=this.find(s.u);l&&(l.fz=!1),this.b.freeze(s.u,!1);break}case"hurtH":r.hp[s.p]=s.hp,r.ar[s.p]=s.armor,s.n-s.block>0?this.pop(o,`-${s.n-s.block}`,s.src==="wx"?"wxh":"bigp"):this.pop(o,"\uB9C9\uC74C!","arm"),wt(s.n-s.block>0?"hit":"armor"),s.n>=4&&this.b.shakeCam(.12),this.root.classList.toggle("ouch",a===0&&s.n-s.block>0),setTimeout(()=>this.root.classList.remove("ouch"),260),this.stats(),await e(230);break;case"die":{let[l,c]=this.find(s.u);this.tags.get(s.u)?.remove(),this.tags.delete(s.u),l&&(r.B[c]=r.B[c].filter(u=>u!==l));let f=this.b.die(s.u);if(t[n+1]?.e!=="die"){wt("die"),await Promise.race([f,e(260)]);for(let u of[0,1])this.b.order(this.side(u),r.B[u].map(h=>h.u))}break}case"weather":r.wx=s.w?{w:s.w,left:s.left}:null,this.b.setSky(s.w),wt(s.w||"clear"),this.stats(),this.H.wx.classList.add("ding"),setTimeout(()=>this.H?.wx.classList.remove("ding"),700),await e(650);break;case"wleft":r.wx&&(r.wx.left=s.left),this.stats();break;case"wx":{wt(s.w),!s.hero||s.bad.length?this.coach(`${li[s.w].say}! ${s.hero?"":this.g.P[s.p].name+(Uv(this.g.P[s.p].name)?"\uC740":"\uB294")+" \uC54C\uB9DE\uC740 \uC637\uC774 \uC5C6\uC5B4\uC694."}`):a===0&&this.coach("\uC637\uACFC \uC9D1 \uB355\uBD84\uC5D0 \uB0A0\uC528\uB97C \uACAC\uB3A0\uC5B4\uC694!"),s.ok.forEach(l=>this.b.hop(l)),s.hero&&this.pop(o,"\uAD1C\uCC2E\uC544!","hea"),await e(380);break}case"proc":this.b.hop(s.u),await e(90);break;case"over":await this.moving,await e(500);break}}await this.moving,this.moving=null}async finish(){if(this.done)return;this.done=!0,this.o.tut||es(null),this.clear();let t=this.g.win===this.view;this.o.mode!=="hot"?wt(t?"win":"lose"):wt("win"),await ai(500),this.dead||this.o.onend(this,t)}close(){this.dead=!0,clearTimeout(this.ae),this.mullDone?.(),this.ab.abort(),this.b.onframe=null,this.root.hidden=!0,this.root.innerHTML="",this.H=null,this.o.net?.close?.()}},Uv=i=>{let t=i.charCodeAt(i.length-1)-44032;return t>=0&&t<11172&&t%28>0};function Hd(){let i=ks({seed:5,first:0,climates:["temperate","polar"],names:["\uB098","\uC5F0\uC2B5 \uC0C1\uB300"],decks:[Array(24).fill("squirrel"),Array(24).fill("lemming")]});i.ev=[],i.uid=500,i.P[0].hand=[{k:401,id:"redfox"}],i.P[0].deck=["bread","honeybee","hanbok","bread","bread"].reverse().concat([]),i.P[0].deck=["squirrel","squirrel","squirrel","hanbok","honeybee"],i.P[1].hand=[{k:402,id:"firstsnow"},{k:403,id:"sparrow"}],i.P[1].deck=Array(10).fill("lemming"),i.P[0].sun=i.P[0].sunMax=3,i.P[1].sunMax=2,i.P[1].hp=4,i.P[1].max=25;let t=0,e=[[{k:"play",id:"sparrow"},{k:"end"}],[{k:"play",id:"firstsnow"},{k:"end"}]],n=0,s=0,r=["\uBD89\uC740\uC5EC\uC6B0 \uCE74\uB4DC\uB97C \uCD08\uC6D0\uC73C\uB85C \uB04C\uC5B4 \uB193\uC73C\uC138\uC694.","\uC774\uC81C \uCC28\uB840 \uB05D\uB0B4\uAE30\uB97C \uB204\uB974\uC138\uC694.","\uBD89\uC740\uC5EC\uC6B0\uB97C \uB04C\uC5B4 \uCC38\uC0C8\uC5D0\uAC8C \uAC00\uC838\uAC00\uC138\uC694. \uC791\uC740 \uB3D9\uBB3C\uC740 \uD55C\uC785\uC5D0 \uBA39\uC5B4\uC694!","\uC798\uD588\uC5B4\uC694! \uCC28\uB840 \uB05D\uB0B4\uAE30\uB97C \uB204\uB974\uC138\uC694.","\uCCAB\uB208\uC774 \uC640\uC11C \uCD94\uC6CC\uC84C\uC5B4\uC694! \uD55C\uBCF5\uC744 \uC785\uC5B4 \uBAB8\uC744 \uC9C0\uD0A4\uC138\uC694.","\uD55C\uBCF5\uC774 \uCD94\uC704\uB97C \uB9C9\uC544 \uC918\uC694. \uC774\uC81C \uBD89\uC740\uC5EC\uC6B0\uB85C \uC0C1\uB300 \uD0D0\uD5D8\uAC00\uB97C \uACF5\uACA9\uD558\uC138\uC694!"];return{state:i,line:()=>r[t]||"",step:()=>t,allow(a,o){let l=a.g;if(l.cur!==0)return!1;let c=o.k==="play"&&l.P[0].hand[o.i]?l.P[0].hand[o.i].id:null;switch(t){case 0:return c==="redfox";case 1:case 3:return o.k==="end";case 2:return o.k==="atk"&&(o.tg==null||typeof o.tg=="number");case 4:return c==="hanbok";case 5:return o.k==="atk"&&(o.tg==null||o.tg==="h1")}return!1},did(a,o){a.view===0&&(a.g.cur===0&&o.k==="end"&&t!==1&&t!==3||([0,2,4,5].includes(t)&&(o.k==="play"||o.k==="atk")&&a.g.cur===0||(t===1||t===3)&&o.k==="end"&&a.g.cur===1)&&t++)},foe(a){let o=e[n]||[{k:"end"}],l=o[s++];if(l.k==="end")return n++,s=0,{k:"end"};let c=a.g.P[1].hand.findIndex(f=>f.id===l.id);return c<0?{k:"end"}:{k:"play",i:c}},at(){return{0:"card:redfox",1:"end",2:"fox>foe",3:"end",4:"card:hanbok",5:"fox>h1"}[t]}}}var Gd=[["stilt","\uACE0\uC0C1 \uAC00\uC625\uC758 \uBC14\uB2E5\uC744 \uB545\uC5D0\uC11C \uB744\uC6B4 \uAE4C\uB2ED\uC740?","\uB545\uC758 \uC5F4\uAE30\uC640 \uC2B5\uAE30, \uBC8C\uB808\uB97C \uD53C\uD558\uB824\uACE0","\uB208\uC774 \uC9C0\uBD95\uC5D0 \uC313\uC774\uC9C0 \uC54A\uAC8C \uD558\uB824\uACE0","\uBAA8\uB798\uBC14\uB78C\uC744 \uB9C9\uC73C\uB824\uACE0"],["aodai","\uB17C\uB77C\uB97C \uC4F0\uBA74 \uC88B\uC740 \uB0A0\uC528\uB294?","\uD587\uBCD5\uC774 \uB728\uAC81\uAC70\uB098 \uBE44\uAC00 \uC3DF\uC544\uC9C8 \uB54C","\uB208\uBCF4\uB77C\uAC00 \uCE60 \uB54C","\uB545\uC774 \uAF41\uAF41 \uC5BC\uC5C8\uC744 \uB54C"],["squall","\uC5F4\uB300 \uC9C0\uC5ED\uC5D0 \uB0B4\uB9AC\uB294 \uC2A4\uCF5C\uC740 \uC5B4\uB5A4 \uBE44\uC77C\uAE4C\uC694?","\uD55C\uB0AE\uC5D0 \uB728\uAC70\uC6CC\uC9C4 \uACF5\uAE30\uAC00 \uC62C\uB77C\uAC00 \uC138\uCC28\uAC8C \uC3DF\uC544\uC9C0\uB294 \uBE44","\uACA8\uC6B8 \uB0B4\uB0B4 \uC870\uAE08\uC529 \uC774\uC5B4\uC9C0\uB294 \uBE44","\uC77C \uB144\uC5D0 \uD55C \uBC88 \uB0B4\uB9AC\uB294 \uBE44"],["nasigoreng","\uC5F4\uB300 \uC9C0\uC5ED\uC5D0 \uBCF6\uAC70\uB098 \uD5A5\uC2E0\uB8CC\uB97C \uB9CE\uC774 \uB123\uC740 \uC74C\uC2DD\uC774 \uBC1C\uB2EC\uD55C \uAE4C\uB2ED\uC740?","\uB354\uC6CC\uC11C \uC74C\uC2DD\uC774 \uC27D\uAC8C \uC0C1\uD558\uAE30 \uB54C\uBB38\uC5D0","\uB554\uAC10\uC744 \uC804\uD600 \uAD6C\uD560 \uC218 \uC5C6\uC5B4\uC11C","\uCC44\uC18C\uAC00 \uB098\uC9C0 \uC54A\uC544\uC11C"],["toucan","\uC655\uBD80\uB9AC\uC0C8\uC758 \uD070 \uBD80\uB9AC\uAC00 \uB354\uC704\uC5D0 \uB3C4\uC6C0\uC774 \uB418\uB294 \uAE4C\uB2ED\uC740?","\uBAB8\uC18D\uC758 \uC5F4\uC744 \uBC16\uC73C\uB85C \uB0B4\uBCF4\uB0B4\uC11C","\uBB3C\uC744 \uB9CE\uC774 \uB2F4\uC544 \uB450\uC5B4\uC11C","\uADF8\uB298\uC744 \uB9CC\uB4E4\uC5B4 \uC8FC\uC5B4\uC11C"],["sarong","\uC0AC\uB871\uC744 \uC785\uC73C\uBA74 \uC2DC\uC6D0\uD55C \uAE4C\uB2ED\uC740?","\uB113\uC740 \uCC9C \uC0AC\uC774\uB85C \uBC14\uB78C\uC774 \uC798 \uD1B5\uD574\uC11C","\uD138\uC774 \uB450\uAECD\uAC8C \uB4E4\uC5B4 \uC788\uC5B4\uC11C","\uBB3C\uC774 \uC804\uD600 \uC2A4\uBA70\uB4E4\uC9C0 \uC54A\uC544\uC11C"],["mudhouse","\uC0AC\uB9C9\uC758 \uD759\uC9D1\uC5D0 \uCC3D\uBB38\uC774 \uC791\uC740 \uAE4C\uB2ED\uC740?","\uD55C\uB0AE\uC758 \uB728\uAC70\uC6B4 \uACF5\uAE30\uB97C \uB9C9\uC73C\uB824\uACE0","\uB208\uC744 \uCE58\uC6B0\uAE30 \uC27D\uAC8C \uD558\uB824\uACE0","\uD64D\uC218\uB97C \uB9C9\uC73C\uB824\uACE0"],["thobe","\uB354\uC6B4 \uC0AC\uB9C9\uC5D0\uC11C \uC628\uBAB8\uC744 \uAC10\uC2F8\uB294 \uC637\uC744 \uC785\uB294 \uAE4C\uB2ED\uC740?","\uAC15\uD55C \uD587\uBCD5\uACFC \uBAA8\uB798\uBC14\uB78C\uC744 \uB9C9\uC73C\uB824\uACE0","\uCD94\uC6B4 \uBC14\uB2F7\uBB3C\uC5D0 \uB4E4\uC5B4\uAC00\uB824\uACE0","\uBE44\uB97C \uD53C\uD558\uB824\uACE0"],["ger","\uBABD\uACE8 \uCD08\uC6D0\uC758 \uAC8C\uB974\uAC00 \uC774\uC0AC\uD558\uAE30 \uC26C\uC6B4 \uC9D1\uC778 \uAE4C\uB2ED\uC740?","\uAC00\uCD95\uC744 \uBAB0\uACE0 \uD480\uC744 \uCC3E\uC544 \uC62E\uACA8 \uB2E4\uB2C8\uAE30 \uB54C\uBB38\uC5D0","\uD574\uB9C8\uB2E4 \uD070 \uD64D\uC218\uAC00 \uB098\uAE30 \uB54C\uBB38\uC5D0","\uB098\uBB34\uAC00 \uC544\uC8FC \uB9CE\uAE30 \uB54C\uBB38\uC5D0"],["cactus","\uC120\uC778\uC7A5\uC758 \uC78E\uC774 \uAC00\uC2DC\uB85C \uBCC0\uD574\uC11C \uC88B\uC740 \uC810\uC740?","\uBB3C\uC744 \uB35C \uBE7C\uC557\uAE34\uB2E4","\uB208\uC774 \uC798 \uC313\uC778\uB2E4","\uB354 \uBE68\uB9AC \uC6C0\uC9C1\uC778\uB2E4"],["fennec","\uC0AC\uB9C9\uC5EC\uC6B0\uC758 \uD070 \uADC0\uAC00 \uD558\uB294 \uC77C\uC740?","\uBAB8\uC758 \uC5F4\uC744 \uBC16\uC73C\uB85C \uB0B4\uBCF4\uB0B8\uB2E4","\uBB3C\uC744 \uC800\uC7A5\uD55C\uB2E4","\uBAA8\uB798\uB97C \uD30C\uB0B8\uB2E4"],["camel","\uB099\uD0C0\uC758 \uD639\uC5D0 \uB4E4\uC5B4 \uC788\uB294 \uAC83\uC740?","\uC9C0\uBC29","\uBB3C","\uBAA8\uB798"],["datepalm","\uB300\uCD94\uC57C\uC790\uB97C \uC8FC\uB85C \uAE30\uB974\uB294 \uACF3\uC740?","\uBB3C\uC744 \uC5BB\uC744 \uC218 \uC788\uB294 \uC624\uC544\uC2DC\uC2A4 \uB458\uB808","\uC77C \uB144 \uB0B4\uB0B4 \uC5B8 \uB545","\uBE44\uAC00 \uB9E4\uC77C \uB0B4\uB9AC\uB294 \uC232"],["hanok","\uD55C\uC625\uC758 \uC628\uB3CC\uACFC \uB9C8\uB8E8\uB294 \uC5B4\uB5BB\uAC8C \uB2E4\uB97C\uAE4C\uC694?","\uC628\uB3CC\uC740 \uACA8\uC6B8\uC744 \uB530\uB73B\uD558\uAC8C, \uB9C8\uB8E8\uB294 \uC5EC\uB984\uC744 \uC2DC\uC6D0\uD558\uAC8C \uD55C\uB2E4","\uB458 \uB2E4 \uBE44\uB97C \uB9C9\uB294\uB2E4","\uC628\uB3CC\uC740 \uC5EC\uB984\uC5D0, \uB9C8\uB8E8\uB294 \uACA8\uC6B8\uC5D0 \uC4F4\uB2E4"],["whitehouse","\uADF8\uB9AC\uC2A4 \uBC14\uB2F7\uAC00 \uC9D1\uC758 \uBCBD\uC744 \uD558\uC597\uAC8C \uCE60\uD55C \uAE4C\uB2ED\uC740?","\uC5EC\uB984\uC758 \uAC15\uD55C \uD587\uBCD5\uC744 \uBC18\uC0AC\uD558\uB824\uACE0","\uB208\uACFC \uBE44\uC2B7\uD558\uAC8C \uBCF4\uC774\uB824\uACE0","\uBC8C\uB808\uB97C \uBD88\uB7EC \uBAA8\uC73C\uB824\uACE0"],["rice","\uBCBC\uAC00 \uC798 \uC790\uB77C\uB294 \uACF3\uC740?","\uC5EC\uB984\uC5D0 \uB365\uACE0 \uBE44\uAC00 \uB9CE\uC774 \uC624\uB294 \uACF3","\uC77C \uB144 \uB0B4\uB0B4 \uB208\uC774 \uB36E\uC778 \uACF3","\uBE44\uAC00 \uAC70\uC758 \uC624\uC9C0 \uC54A\uB294 \uACF3"],["kimchi","\uAE40\uCE58\uB97C \uB2F4\uAC00 \uBA39\uAC8C \uB41C \uAE4C\uB2ED\uC740?","\uCC44\uC18C\uAC00 \uB098\uC9C0 \uC54A\uB294 \uACA8\uC6B8\uC5D0\uB3C4 \uBA39\uC73C\uB824\uACE0","\uC5EC\uB984\uC5D0 \uBB3C\uC744 \uC544\uB07C\uB824\uACE0","\uBAA8\uB798\uBC14\uB78C\uC744 \uB9C9\uC73C\uB824\uACE0"],["swallow","\uC81C\uBE44\uAC00 \uAC00\uC744\uC5D0 \uB0A8\uCABD\uC73C\uB85C \uB5A0\uB098\uB294 \uAE4C\uB2ED\uC740?","\uCD94\uC6B4 \uACA8\uC6B8\uC744 \uD53C\uD574 \uB530\uB73B\uD55C \uACF3\uC5D0\uC11C \uC9C0\uB0B4\uB824\uACE0","\uB3C4\uD1A0\uB9AC\uB97C \uC228\uAE30\uB824\uACE0","\uACA8\uC6B8\uC7A0\uC744 \uC790\uB824\uACE0"],["hanbok","\uD55C\uBCF5\uC744 \uACC4\uC808\uB9C8\uB2E4 \uB2E4\uB978 \uCC9C\uC73C\uB85C \uC9C0\uC740 \uAE4C\uB2ED\uC740?","\uC5EC\uB984\uC740 \uB365\uACE0 \uACA8\uC6B8\uC740 \uCD94\uC6CC\uC11C","\uC77C \uB144 \uB0B4\uB0B4 \uB0A0\uC528\uAC00 \uAC19\uC544\uC11C","\uBAA8\uB798\uBC14\uB78C\uC774 \uC790\uC8FC \uBD88\uC5B4\uC11C"],["steeproof","\uC9C0\uBD95\uC744 \uBFB0\uC871\uD558\uAC8C \uB9CC\uB4E0 \uAE4C\uB2ED\uC740?","\uBB34\uAC70\uC6B4 \uB208\uC774 \uBBF8\uB044\uB7EC\uC838 \uB0B4\uB9AC\uAC8C \uD558\uB824\uACE0","\uD587\uBCD5\uC744 \uB354 \uB9CE\uC774 \uBC1B\uC73C\uB824\uACE0","\uBC14\uB78C\uC744 \uC9D1 \uC548\uC5D0 \uBAA8\uC73C\uB824\uACE0"],["izba","\uB0C9\uB300 \uC9C0\uC5ED\uC5D0 \uD1B5\uB098\uBB34\uC9D1\uC774 \uB9CE\uC740 \uAE4C\uB2ED\uC740?","\uBC14\uB298\uC78E\uB098\uBB34 \uC232\uC774 \uB113\uC5B4 \uD1B5\uB098\uBB34\uB97C \uAD6C\uD558\uAE30 \uC26C\uC6CC\uC11C","\uD759\uC774 \uC804\uD600 \uC5C6\uC5B4\uC11C","\uC9D1\uC744 \uC790\uC8FC \uC62E\uACA8\uC57C \uD574\uC11C"],["spruce","\uAC00\uBB38\uBE44\uB098\uBB34 \uAC19\uC740 \uBC14\uB298\uC78E\uB098\uBB34\uAC00 \uB0C9\uB300 \uC9C0\uC5ED\uC5D0 \uB9CE\uC740 \uAE4C\uB2ED\uC740?","\uCDA5\uACE0 \uB208\uC774 \uB9CE\uC544\uB3C4 \uC798 \uACAC\uB38C\uC11C","\uBB3C\uC774 \uC804\uD600 \uD544\uC694 \uC5C6\uC5B4\uC11C","\uB354\uC6B4 \uACF3\uC744 \uC88B\uC544\uD574\uC11C"],["ushanka","\uC6B0\uC0E8\uCE74\uAC00 \uADC0\uAE4C\uC9C0 \uB36E\uB294 \uAE4C\uB2ED\uC740?","\uADC0\uC5D0\uC11C \uC5F4\uC774 \uBE60\uC838\uB098\uAC00\uC9C0 \uC54A\uAC8C \uD558\uB824\uACE0","\uC18C\uB9AC\uB97C \uB354 \uC798 \uB4E4\uC73C\uB824\uACE0","\uBE44\uB97C \uB9C9\uC73C\uB824\uACE0"],["snowhare","\uB208\uB367\uC2E0\uD1A0\uB07C\uC758 \uACA8\uC6B8 \uD138\uC774 \uD770\uC0C9\uC774\uBA74 \uC88B\uC740 \uC810\uC740?","\uB208 \uC18D\uC5D0\uC11C \uCC9C\uC801\uC758 \uB208\uC5D0 \uC798 \uB744\uC9C0 \uC54A\uB294\uB2E4","\uD587\uBCD5\uC744 \uB354 \uB9CE\uC774 \uBC1B\uB294\uB2E4","\uBB3C\uC5D0 \uC798 \uB72C\uB2E4"],["lynx","\uC2A4\uB77C\uC18C\uB2C8\uAC00 \uB208\uC5D0 \uC798 \uBE60\uC9C0\uC9C0 \uC54A\uB294 \uAE4C\uB2ED\uC740?","\uBC1C\uC774 \uB113\uACE0 \uD138\uC774 \uB9CE\uC544\uC11C","\uB2E4\uB9AC\uAC00 \uC544\uC8FC \uC9E7\uC544\uC11C","\uAF2C\uB9AC\uAC00 \uAE38\uC5B4\uC11C"],["pilehouse","\uC5B8 \uB545 \uC704\uC758 \uC9D1\uC744 \uAE30\uB465\uC73C\uB85C \uB744\uC6B4 \uAE4C\uB2ED\uC740?","\uC9D1\uC758 \uC5F4\uAE30\uAC00 \uC5B8 \uB545\uC744 \uB179\uC774\uC9C0 \uC54A\uAC8C \uD558\uB824\uACE0","\uAC15\uBB3C\uC774 \uB118\uCE58\uAE30 \uB54C\uBB38\uC5D0","\uB354\uC704\uB97C \uD53C\uD558\uB824\uACE0"],["anorak","\uC544\uB178\uB77D\uC744 \uAC00\uC8FD\uC73C\uB85C \uC9D3\uACE0 \uBAA8\uC790\uB97C \uB2E8 \uAE4C\uB2ED\uC740?","\uCC2C \uBC14\uB78C\uC774 \uB4E4\uC5B4\uC624\uC9C0 \uC54A\uAC8C \uD558\uB824\uACE0","\uBB3C\uC18D\uC5D0\uC11C \uC228\uC744 \uC26C\uB824\uACE0","\uB540\uC744 \uB9CE\uC774 \uD758\uB9AC\uB824\uACE0"],["herding","\uD230\uB4DC\uB77C \uC0AC\uB78C\uB4E4\uC774 \uC21C\uB85D\uC744 \uBAB0\uACE0 \uB2E4\uB2C8\uB294 \uAE4C\uB2ED\uC740?","\uB18D\uC0AC\uC9D3\uAE30 \uC5B4\uB835\uACE0 \uC21C\uB85D\uC758 \uBA39\uC774\uB97C \uCC3E\uC544\uC57C \uD574\uC11C","\uC21C\uB85D\uC774 \uBB3C\uC744 \uC2EB\uC5B4\uD574\uC11C","\uBCBC\uB97C \uC2EC\uC73C\uB824\uACE0"],["arcticwillow","\uBD81\uADF9\uBC84\uB4E4\uC774 \uB545\uC5D0 \uBD99\uC5B4 \uC790\uB77C\uB294 \uAE4C\uB2ED\uC740?","\uCC2C \uBC14\uB78C\uC744 \uD53C\uD558\uB824\uACE0","\uD587\uBE5B\uC744 \uD53C\uD558\uB824\uACE0","\uBB3C\uACE0\uAE30\uB97C \uC7A1\uC73C\uB824\uACE0"],["polarbear","\uBC14\uB2E4 \uC5BC\uC74C\uC774 \uC904\uBA74 \uBD81\uADF9\uACF0\uC774 \uD798\uB4E4\uC5B4\uC9C0\uB294 \uAE4C\uB2ED\uC740?","\uC5BC\uC74C \uC704\uC5D0\uC11C \uBB3C\uBC94\uC744 \uC0AC\uB0E5\uD558\uAE30 \uB54C\uBB38\uC5D0","\uC5BC\uC74C\uC744 \uBA39\uACE0 \uC0B4\uAE30 \uB54C\uBB38\uC5D0","\uB354\uC6B4 \uACF3\uC73C\uB85C \uC774\uC0AC\uD574\uC57C \uD574\uC11C"],["penguin","\uD669\uC81C\uD3AD\uADC4\uB4E4\uC774 \uBAB8\uC744 \uBC14\uC2F9 \uBD99\uC774\uB294 \uAE4C\uB2ED\uC740?","\uC11C\uB85C \uC5F4\uC744 \uB098\uB204\uC5B4 \uCD94\uC704\uB97C \uACAC\uB514\uB824\uACE0","\uBB3C\uC744 \uB9C8\uC2DC\uB824\uACE0","\uD587\uBE5B\uC744 \uAC00\uB9AC\uB824\uACE0"],["poncho","\uC548\uB370\uC2A4 \uC0AC\uB78C\uB4E4\uC774 \uD310\uCD08\uB97C \uC785\uB294 \uAE4C\uB2ED\uC740?","\uB0AE\uACFC \uBC24\uC758 \uAE30\uC628 \uCC28\uAC00 \uCEE4\uC11C \uC785\uACE0 \uBC97\uAE30 \uC26C\uC6CC\uC57C \uD574\uC11C","\uB298 \uBE44\uAC00 \uC640\uC11C","\uBC14\uB2E4\uC5D0\uC11C \uD5E4\uC5C4\uCE58\uB824\uACE0"],["springall","\uC801\uB3C4 \uBD80\uADFC\uC758 \uB192\uC740 \uACF3\uC5D0 \uB3C4\uC2DC\uAC00 \uC0DD\uAE34 \uAE4C\uB2ED\uC740?","\uC77C \uB144 \uB0B4\uB0B4 \uBD04\uCC98\uB7FC \uC11C\uB298\uD574\uC11C","\uB208\uC774 \uB298 \uC313\uC5EC \uC788\uC5B4\uC11C","\uBC14\uB2E4\uAC00 \uAC00\uAE4C\uC6CC\uC11C"],["chuno","\uCD94\uB1E8\uB294 \uC5B4\uB5BB\uAC8C \uB9CC\uB4E4\uAE4C\uC694?","\uCD94\uC6B4 \uBC24\uC5D0 \uC5BC\uB9AC\uACE0 \uB0AE \uD587\uBCD5\uC5D0 \uB9D0\uB824\uC11C","\uC18C\uAE08\uBB3C\uC5D0 \uC624\uB798 \uB2F4\uAC00\uC11C","\uD5A5\uC2E0\uB8CC\uB97C \uB123\uACE0 \uAE30\uB984\uC5D0 \uBCF6\uC544\uC11C"],["stonehouse","\uB192\uC740 \uC0B0\uC5D0\uC11C \uB3CC\uB85C \uC9D1\uC744 \uC9D3\uB294 \uAE4C\uB2ED\uC740?","\uB098\uBB34\uAC00 \uC798 \uC790\uB77C\uC9C0 \uC54A\uC544\uC11C","\uB208\uC774 \uC804\uD600 \uC624\uC9C0 \uC54A\uC544\uC11C","\uB3CC\uC774 \uAC00\uBCBC\uC6CC\uC11C"],["potato","\uAC10\uC790\uC758 \uACE0\uD5A5\uC740 \uC5B4\uB514\uC77C\uAE4C\uC694?","\uC548\uB370\uC2A4 \uACE0\uC0B0 \uC9C0\uC5ED","\uC0AC\uD558\uB77C \uC0AC\uB9C9","\uB0A8\uADF9"],["reedisland","\uD2F0\uD2F0\uCE74\uCE74\uD638\uC758 \uC6B0\uB85C\uC2A4 \uC0AC\uB78C\uB4E4\uC774 \uC9D1\uC744 \uC9D3\uB294 \uC7AC\uB8CC\uB294?","\uD1A0\uD1A0\uB77C\uB77C\uB294 \uAC08\uB300","\uC5BC\uC74C \uBCBD\uB3CC","\uCF54\uB07C\uB9AC \uAC00\uC8FD"],["mushroom","\uBC84\uC12F\uC774 \uC0DD\uD0DC\uACC4\uC5D0\uC11C \uD558\uB294 \uC77C\uC740?","\uC8FD\uC740 \uC0DD\uBB3C\uC744 \uBD84\uD574\uD574 \uD759\uC73C\uB85C \uB3CC\uB824\uC900\uB2E4","\uD587\uBE5B\uC73C\uB85C \uC2A4\uC2A4\uB85C \uC591\uBD84\uC744 \uB9CC\uB4E0\uB2E4","\uC791\uC740 \uB3D9\uBB3C\uC744 \uC0AC\uB0E5\uD55C\uB2E4"]];var Wd=()=>window.GIHU_FIREBASE||null,Fv=()=>!!(window.claude&&window.claude.use),lu=i=>String(i||"").replace(/\D/g,"").slice(0,5),Xd=()=>String(1e4+Math.floor(Math.random()*9e4)),au=i=>{try{let t=typeof i.deck=="string"?JSON.parse(i.deck):i.deck;return!i||typeof i.clim!="string"||cs(i.clim,t)?null:{uid:String(i.uid||""),name:String(i.name||"\uCE5C\uAD6C").slice(0,8),clim:i.clim,deck:t}}catch{return null}},$d=null;async function kv(){if(window.__FAKE_FB)return window.__FAKE_FB;if(!Wd())throw new Error("\uC628\uB77C\uC778 \uC11C\uBC84\uAC00 \uC544\uC9C1 \uC5F0\uACB0\uB418\uC9C0 \uC54A\uC558\uC5B4\uC694.");return $d||=(async()=>(await import(new URL("fb.js",document.baseURI).href)).connect(Wd()))().catch(i=>{throw $d=null,i})}var Ra=i=>{let t=String(i&&(i.code||i.message)||i);return/permission/i.test(t)?new Error("\uC11C\uBC84\uAC00 \uC774 \uAC8C\uC784\uC744 \uC544\uC9C1 \uD5C8\uB77D\uD558\uC9C0 \uC54A\uC558\uC5B4\uC694. \uC120\uC0DD\uB2D8\uAED8 \uC54C\uB824 \uC8FC\uC138\uC694."):/network|fetch|import|timeout/i.test(t)?new Error("\uC778\uD130\uB137\uC5D0 \uC5F0\uACB0\uD558\uC9C0 \uBABB\uD588\uC5B4\uC694. \uC640\uC774\uD30C\uC774\uB97C \uD655\uC778\uD574 \uC8FC\uC138\uC694."):i instanceof Error?i:new Error(t)},Ti=(i,t=12e3)=>Promise.race([i,new Promise((e,n)=>setTimeout(()=>n(new Error("network timeout")),t))]),cc=class{constructor(t){this.d=t,this.off=[],this.kind="fire"}p(t){return`cards/${this.code}/${t}`}async create(t){let e=this.d;for(let n=0;n<8&&(this.code=Xd(),!!await Ti(e.get(this.p("host"))));n++);return this.host=!0,await Ti(e.set(this.p("host"),{uid:e.uid,name:t.name,clim:t.clim,deck:JSON.stringify(t.deck),at:Date.now()})),this.alive("host"),this.code}async join(t,e){this.code=t;let n=this.d,s=await Ti(n.get(this.p("host")));if(!s)throw new Error("\uADF8 \uBC88\uD638\uC758 \uBC29\uC774 \uC5C6\uC5B4\uC694. \uB2E4\uC12F \uC790\uB9AC \uC22B\uC790\uB97C \uB2E4\uC2DC \uD655\uC778\uD574 \uC8FC\uC138\uC694.");if(s.uid===n.uid)throw new Error("\uAC19\uC740 \uAE30\uAE30\uC5D0\uC11C\uB294 \uB4E4\uC5B4\uC62C \uC218 \uC5C6\uC5B4\uC694.");let r=await Ti(n.get(this.p("guest")));if(r&&r.uid!==n.uid)throw new Error("\uC774\uBBF8 \uB450 \uBA85\uC774 \uB4E4\uC5B4\uAC04 \uBC29\uC774\uC5D0\uC694.");this.host=!1,await Ti(n.set(this.p("guest"),{uid:n.uid,name:e.name,clim:e.clim,deck:JSON.stringify(e.deck),at:Date.now()})),this.alive("guest")}async resume(t){this.code=t;let e=this.d,n=await Ti(e.get(this.p("host"))),s=await Ti(e.get(this.p("guest")));if(n&&n.uid===e.uid)this.host=!0;else if(n&&s&&s.uid===e.uid)this.host=!1;else throw new Error("\uADF8 \uBC29\uC774 \uC774\uBBF8 \uB2EB\uD614\uC5B4\uC694.");this.alive(this.host?"host":"guest")}parse(t){let e=[];for(let n of Object.keys(t||{}).sort())try{e[+n]={me:t[n].u===this.d.uid,a:JSON.parse(t[n].a)}}catch{}return e}async past(t){return this.parse(await Ti(this.d.get(this.p("a/"+t))))}async emote(t){await this.d.set(this.p("e/"+(this.host?"host":"guest")),{k:t,t:Date.now()})}emotes(t){let e=!0;this.off.push(this.d.on(this.p("e/"+(this.host?"guest":"host")),n=>{n&&!e&&t(+n.k),e=!1}))}alive(t){this.d.presence(this.p("on/"+t))}peers(t){let e={};for(let n of["host","guest"])this.off.push(this.d.on(this.p(n),s=>{e[n]=s?au(s):null,t(e.host,e.guest)}))}online(t){this.off.push(this.d.on(this.p("on/"+(this.host?"guest":"host")),e=>t(!!e)))}async start(t,e){await this.d.set(this.p("g/"+t),{seed:e.seed,first:e.first})}games(t){this.off.push(this.d.on(this.p("g"),e=>{if(!e)return;let n=Array.isArray(e)?e:Object.assign([],e);for(let s=n.length-1;s>=0;s--)if(n[s]&&typeof n[s].seed=="number"){t(s,n[s]);break}}))}async send(t,e,n){await this.d.set(this.p(`a/${t}/${String(e).padStart(3,"0")}`),{u:this.d.uid,a:JSON.stringify(n)})}acts(t,e){let n=this.d.on(this.p("a/"+t),s=>{s&&e(this.parse(s))});return this.off.push(n),n}close(){this.off.forEach(t=>t()),this.off=[];try{this.d.leave(this.p("on/"+(this.host?"host":"guest"))),this.host&&this.d.set(`cards/${this.code}`,null).catch(()=>{})}catch{}}},ou=class{constructor(t){this.r=t,this.kind="room",this.st={v:1,acts:{}},this.other=null,this.cbs=[],this.id=Math.random().toString(36).slice(2,10),t.onPeers(e=>{let s=(Array.isArray(e)?e:[...e?.values?.()??Object.values(e||{})]).map(a=>a.presence||a.state||a.data||a).filter(a=>a&&a.gh&&a.gh.code===this.code&&a.gh.id!==this.id),r=s.length?s[s.length-1].gh:null;this.other=r,this.cbs.forEach(a=>a())})}push(){this.r.presence({gh:{...this.st,code:this.code,id:this.id}}),this.cbs.forEach(t=>t())}async create(t){return this.host=!0,this.code=Xd(),this.st.who="host",this.st.me={...t,uid:this.id},this.push(),this.code}async join(t,e){this.host=!1,this.code=t,this.st.who="guest",this.st.me={...e,uid:this.id},this.push();for(let n=0;n<24;n++)if(await new Promise(s=>setTimeout(s,250)),this.other)return;throw new Error("\uADF8 \uBC88\uD638\uC758 \uBC29\uC744 \uCC3E\uC9C0 \uBABB\uD588\uC5B4\uC694. \uB450 \uAE30\uAE30\uC5D0\uC11C \uAC19\uC740 \uD398\uC774\uC9C0\uB97C \uC5F4\uC5C8\uB294\uC9C0 \uD655\uC778\uD574 \uC8FC\uC138\uC694.")}add(t){return this.cbs.push(t),t(),()=>{this.cbs=this.cbs.filter(n=>n!==t)}}peers(t){this.add(()=>{let e=au(this.st.me),n=this.other&&au(this.other.me);this.host?t(e,n):t(n,e)})}online(t){let e;this.add(()=>{let n=!!this.other;n!==e&&(e=n,t(n))})}async start(t,e){this.st.game={n:t,...e},this.push()}games(t){this.add(()=>{let e=this.host?this.st.game:this.other&&this.other.game;e&&typeof e.seed=="number"&&t(e.n,e)})}async send(t,e,n){(this.st.acts[t]||={})[e]=n;for(let s in this.st.acts)+s<t-1&&delete this.st.acts[s];this.push()}async past(){return[]}async emote(t){this.st.emo={k:t,t:Date.now()},this.push()}emotes(t){let e=0;this.add(()=>{let n=this.other&&this.other.emo;n&&n.t!==e&&(e=n.t,t(+n.k))})}acts(t,e){return this.add(()=>{let n=[],s=this.st.acts[t]||{},r=this.other&&this.other.acts&&this.other.acts[t]||{};for(let a in r)n[+a]={me:!1,a:r[a]};for(let a in s)n[+a]={me:!0,a:s[a]};e(n)})}close(){this.cbs=[];try{this.r.presence({gh:null})}catch{}}};async function hc(){try{if(window.__FAKE_FB)return new cc(window.__FAKE_FB);if(Fv()){let i=await Promise.race([window.claude.use("room"),new Promise(t=>setTimeout(()=>t(null),8e3))]);if(i)return new ou(i);throw new Error("\uC774 \uD654\uBA74\uC5D0\uC11C\uB294 \uBC29 \uCF54\uB4DC \uB300\uC804\uC744 \uC5F4 \uC218 \uC5C6\uC5B4\uC694. \uCEF4\uD4E8\uD130\uB098 \uD55C \uAE30\uAE30\uC5D0\uC11C \uB458\uC774 \uACA8\uB8F0 \uC218 \uC788\uC5B4\uC694.")}return new cc(await Ti(kv()))}catch(i){throw Ra(i)}}var Er=function(i,t){let s=i,r=Pa[t],a=null,o=0,l=null,c=[],f={},u=function(M,x){o=s*4+17,a=(function(y){let A=new Array(y);for(let E=0;E<y;E+=1){A[E]=new Array(y);for(let I=0;I<y;I+=1)A[E][I]=null}return A})(o),h(0,0),h(o-7,0),h(0,o-7),_(),p(),g(M,x),s>=7&&m(M),l==null&&(l=b(s,r,c)),w(l,x)},h=function(M,x){for(let y=-1;y<=7;y+=1)if(!(M+y<=-1||o<=M+y))for(let A=-1;A<=7;A+=1)x+A<=-1||o<=x+A||(0<=y&&y<=6&&(A==0||A==6)||0<=A&&A<=6&&(y==0||y==6)||2<=y&&y<=4&&2<=A&&A<=4?a[M+y][x+A]=!0:a[M+y][x+A]=!1)},d=function(){let M=0,x=0;for(let y=0;y<8;y+=1){u(!0,y);let A=ss.getLostPoint(f);(y==0||M>A)&&(M=A,x=y)}return x},p=function(){for(let M=8;M<o-8;M+=1)a[M][6]==null&&(a[M][6]=M%2==0);for(let M=8;M<o-8;M+=1)a[6][M]==null&&(a[6][M]=M%2==0)},_=function(){let M=ss.getPatternPosition(s);for(let x=0;x<M.length;x+=1)for(let y=0;y<M.length;y+=1){let A=M[x],E=M[y];if(a[A][E]==null)for(let I=-2;I<=2;I+=1)for(let L=-2;L<=2;L+=1)I==-2||I==2||L==-2||L==2||I==0&&L==0?a[A+I][E+L]=!0:a[A+I][E+L]=!1}},m=function(M){let x=ss.getBCHTypeNumber(s);for(let y=0;y<18;y+=1){let A=!M&&(x>>y&1)==1;a[Math.floor(y/3)][y%3+o-8-3]=A}for(let y=0;y<18;y+=1){let A=!M&&(x>>y&1)==1;a[y%3+o-8-3][Math.floor(y/3)]=A}},g=function(M,x){let y=r<<3|x,A=ss.getBCHTypeInfo(y);for(let E=0;E<15;E+=1){let I=!M&&(A>>E&1)==1;E<6?a[E][8]=I:E<8?a[E+1][8]=I:a[o-15+E][8]=I}for(let E=0;E<15;E+=1){let I=!M&&(A>>E&1)==1;E<8?a[8][o-E-1]=I:E<9?a[8][15-E-1+1]=I:a[8][15-E-1]=I}a[o-8][8]=!M},w=function(M,x){let y=-1,A=o-1,E=7,I=0,L=ss.getMaskFunction(x);for(let z=o-1;z>0;z-=2)for(z==6&&(z-=1);;){for(let D=0;D<2;D+=1)if(a[A][z-D]==null){let G=!1;I<M.length&&(G=(M[I]>>>E&1)==1),L(A,z-D)&&(G=!G),a[A][z-D]=G,E-=1,E==-1&&(I+=1,E=7)}if(A+=y,A<0||o<=A){A-=y,y=-y;break}}},C=function(M,x){let y=0,A=0,E=0,I=new Array(x.length),L=new Array(x.length);for(let O=0;O<x.length;O+=1){let X=x[O].dataCount,Q=x[O].totalCount-X;A=Math.max(A,X),E=Math.max(E,Q),I[O]=new Array(X);for(let Xt=0;Xt<I[O].length;Xt+=1)I[O][Xt]=255&M.getBuffer()[Xt+y];y+=X;let at=ss.getErrorCorrectPolynomial(Q),Mt=Ia(I[O],at.getLength()-1).mod(at);L[O]=new Array(at.getLength()-1);for(let Xt=0;Xt<L[O].length;Xt+=1){let _e=Xt+Mt.getLength()-L[O].length;L[O][Xt]=_e>=0?Mt.getAt(_e):0}}let z=0;for(let O=0;O<x.length;O+=1)z+=x[O].totalCount;let D=new Array(z),G=0;for(let O=0;O<A;O+=1)for(let X=0;X<x.length;X+=1)O<I[X].length&&(D[G]=I[X][O],G+=1);for(let O=0;O<E;O+=1)for(let X=0;X<x.length;X+=1)O<L[X].length&&(D[G]=L[X][O],G+=1);return D},b=function(M,x,y){let A=qd.getRSBlocks(M,x),E=Yd();for(let L=0;L<y.length;L+=1){let z=y[L];E.put(z.getMode(),4),E.put(z.getLength(),ss.getLengthInBits(z.getMode(),M)),z.write(E)}let I=0;for(let L=0;L<A.length;L+=1)I+=A[L].dataCount;if(E.getLengthInBits()>I*8)throw"code length overflow. ("+E.getLengthInBits()+">"+I*8+")";for(E.getLengthInBits()+4<=I*8&&E.put(0,4);E.getLengthInBits()%8!=0;)E.putBit(!1);for(;!(E.getLengthInBits()>=I*8||(E.put(236,8),E.getLengthInBits()>=I*8));)E.put(17,8);return C(E,A)};f.addData=function(M,x){x=x||"Byte";let y=null;switch(x){case"Numeric":y=Bv(M);break;case"Alphanumeric":y=zv(M);break;case"Byte":y=Vv(M);break;case"Kanji":y=Hv(M);break;default:throw"mode:"+x}c.push(y),l=null},f.isDark=function(M,x){if(M<0||o<=M||x<0||o<=x)throw M+","+x;return a[M][x]},f.getModuleCount=function(){return o},f.make=function(){if(s<1){let M=1;for(;M<40;M++){let x=qd.getRSBlocks(M,r),y=Yd();for(let E=0;E<c.length;E++){let I=c[E];y.put(I.getMode(),4),y.put(I.getLength(),ss.getLengthInBits(I.getMode(),M)),I.write(y)}let A=0;for(let E=0;E<x.length;E++)A+=x[E].dataCount;if(y.getLengthInBits()<=A*8)break}s=M}u(!1,d())},f.createTableTag=function(M,x){M=M||2,x=typeof x>"u"?M*4:x;let y="";y+='<table style="',y+=" border-width: 0px; border-style: none;",y+=" border-collapse: collapse;",y+=" padding: 0px; margin: "+x+"px;",y+='">',y+="<tbody>";for(let A=0;A<f.getModuleCount();A+=1){y+="<tr>";for(let E=0;E<f.getModuleCount();E+=1)y+='<td style="',y+=" border-width: 0px; border-style: none;",y+=" border-collapse: collapse;",y+=" padding: 0px; margin: 0px;",y+=" width: "+M+"px;",y+=" height: "+M+"px;",y+=" background-color: ",y+=f.isDark(A,E)?"#000000":"#ffffff",y+=";",y+='"/>';y+="</tr>"}return y+="</tbody>",y+="</table>",y},f.createSvgTag=function(M,x,y,A){let E={};typeof arguments[0]=="object"&&(E=arguments[0],M=E.cellSize,x=E.margin,y=E.alt,A=E.title),M=M||2,x=typeof x>"u"?M*4:x,y=typeof y=="string"?{text:y}:y||{},y.text=y.text||null,y.id=y.text?y.id||"qrcode-description":null,A=typeof A=="string"?{text:A}:A||{},A.text=A.text||null,A.id=A.text?A.id||"qrcode-title":null;let I=f.getModuleCount()*M+x*2,L,z,D,G,O="",X;for(X="l"+M+",0 0,"+M+" -"+M+",0 0,-"+M+"z ",O+='<svg version="1.1" xmlns="http://www.w3.org/2000/svg"',O+=E.scalable?"":' width="'+I+'px" height="'+I+'px"',O+=' viewBox="0 0 '+I+" "+I+'" ',O+=' preserveAspectRatio="xMinYMin meet"',O+=A.text||y.text?' role="img" aria-labelledby="'+R([A.id,y.id].join(" ").trim())+'"':"",O+=">",O+=A.text?'<title id="'+R(A.id)+'">'+R(A.text)+"</title>":"",O+=y.text?'<description id="'+R(y.id)+'">'+R(y.text)+"</description>":"",O+='<rect width="100%" height="100%" fill="white" cx="0" cy="0"/>',O+='<path d="',D=0;D<f.getModuleCount();D+=1)for(G=D*M+x,L=0;L<f.getModuleCount();L+=1)f.isDark(D,L)&&(z=L*M+x,O+="M"+z+","+G+X);return O+='" stroke="transparent" fill="black"/>',O+="</svg>",O},f.createDataURL=function(M,x){M=M||2,x=typeof x>"u"?M*4:x;let y=f.getModuleCount()*M+x*2,A=x,E=y-x;return Xv(y,y,function(I,L){if(A<=I&&I<E&&A<=L&&L<E){let z=Math.floor((I-A)/M),D=Math.floor((L-A)/M);return f.isDark(D,z)?0:1}else return 1})},f.createImgTag=function(M,x,y){M=M||2,x=typeof x>"u"?M*4:x;let A=f.getModuleCount()*M+x*2,E="";return E+="<img",E+=' src="',E+=f.createDataURL(M,x),E+='"',E+=' width="',E+=A,E+='"',E+=' height="',E+=A,E+='"',y&&(E+=' alt="',E+=R(y),E+='"'),E+="/>",E};let R=function(M){let x="";for(let y=0;y<M.length;y+=1){let A=M.charAt(y);switch(A){case"<":x+="&lt;";break;case">":x+="&gt;";break;case"&":x+="&amp;";break;case'"':x+="&quot;";break;default:x+=A;break}}return x},T=function(M){M=typeof M>"u"?2:M;let y=f.getModuleCount()*1+M*2,A=M,E=y-M,I,L,z,D,G,O={"\u2588\u2588":"\u2588","\u2588 ":"\u2580"," \u2588":"\u2584","  ":" "},X={"\u2588\u2588":"\u2580","\u2588 ":"\u2580"," \u2588":" ","  ":" "},Q="";for(I=0;I<y;I+=2){for(z=Math.floor((I-A)/1),D=Math.floor((I+1-A)/1),L=0;L<y;L+=1)G="\u2588",A<=L&&L<E&&A<=I&&I<E&&f.isDark(z,Math.floor((L-A)/1))&&(G=" "),A<=L&&L<E&&A<=I+1&&I+1<E&&f.isDark(D,Math.floor((L-A)/1))?G+=" ":G+="\u2588",Q+=M<1&&I+1>=E?X[G]:O[G];Q+=`
`}return y%2&&M>0?Q.substring(0,Q.length-y-1)+Array(y+1).join("\u2580"):Q.substring(0,Q.length-1)};return f.createASCII=function(M,x){if(M=M||1,M<2)return T(x);M-=1,x=typeof x>"u"?M*2:x;let y=f.getModuleCount()*M+x*2,A=x,E=y-x,I,L,z,D,G=Array(M+1).join("\u2588\u2588"),O=Array(M+1).join("  "),X="",Q="";for(I=0;I<y;I+=1){for(z=Math.floor((I-A)/M),Q="",L=0;L<y;L+=1)D=1,A<=L&&L<E&&A<=I&&I<E&&f.isDark(z,Math.floor((L-A)/M))&&(D=0),Q+=D?G:O;for(z=0;z<M;z+=1)X+=Q+`
`}return X.substring(0,X.length-1)},f.renderTo2dContext=function(M,x){x=x||2;let y=f.getModuleCount();for(let A=0;A<y;A++)for(let E=0;E<y;E++)M.fillStyle=f.isDark(A,E)?"black":"white",M.fillRect(E*x,A*x,x,x)},f};Er.stringToBytes=function(i){let t=[];for(let e=0;e<i.length;e+=1){let n=i.charCodeAt(e);t.push(n&255)}return t};Er.createStringToBytes=function(i,t){let e=(function(){let s=Wv(i),r=function(){let l=s.read();if(l==-1)throw"eof";return l},a=0,o={};for(;;){let l=s.read();if(l==-1)break;let c=r(),f=r(),u=r(),h=String.fromCharCode(l<<8|c),d=f<<8|u;o[h]=d,a+=1}if(a!=t)throw a+" != "+t;return o})(),n=63;return function(s){let r=[];for(let a=0;a<s.length;a+=1){let o=s.charCodeAt(a);if(o<128)r.push(o);else{let l=e[s.charAt(a)];typeof l=="number"?(l&255)==l?r.push(l):(r.push(l>>>8),r.push(l&255)):r.push(n)}}return r}};var nn={MODE_NUMBER:1,MODE_ALPHA_NUM:2,MODE_8BIT_BYTE:4,MODE_KANJI:8},Pa={L:1,M:0,Q:3,H:2},is={PATTERN000:0,PATTERN001:1,PATTERN010:2,PATTERN011:3,PATTERN100:4,PATTERN101:5,PATTERN110:6,PATTERN111:7},ss=(function(){let i=[[],[6,18],[6,22],[6,26],[6,30],[6,34],[6,22,38],[6,24,42],[6,26,46],[6,28,50],[6,30,54],[6,32,58],[6,34,62],[6,26,46,66],[6,26,48,70],[6,26,50,74],[6,30,54,78],[6,30,56,82],[6,30,58,86],[6,34,62,90],[6,28,50,72,94],[6,26,50,74,98],[6,30,54,78,102],[6,28,54,80,106],[6,32,58,84,110],[6,30,58,86,114],[6,34,62,90,118],[6,26,50,74,98,122],[6,30,54,78,102,126],[6,26,52,78,104,130],[6,30,56,82,108,134],[6,34,60,86,112,138],[6,30,58,86,114,142],[6,34,62,90,118,146],[6,30,54,78,102,126,150],[6,24,50,76,102,128,154],[6,28,54,80,106,132,158],[6,32,58,84,110,136,162],[6,26,54,82,110,138,166],[6,30,58,86,114,142,170]],t=1335,e=7973,n=21522,s={},r=function(a){let o=0;for(;a!=0;)o+=1,a>>>=1;return o};return s.getBCHTypeInfo=function(a){let o=a<<10;for(;r(o)-r(t)>=0;)o^=t<<r(o)-r(t);return(a<<10|o)^n},s.getBCHTypeNumber=function(a){let o=a<<12;for(;r(o)-r(e)>=0;)o^=e<<r(o)-r(e);return a<<12|o},s.getPatternPosition=function(a){return i[a-1]},s.getMaskFunction=function(a){switch(a){case is.PATTERN000:return function(o,l){return(o+l)%2==0};case is.PATTERN001:return function(o,l){return o%2==0};case is.PATTERN010:return function(o,l){return l%3==0};case is.PATTERN011:return function(o,l){return(o+l)%3==0};case is.PATTERN100:return function(o,l){return(Math.floor(o/2)+Math.floor(l/3))%2==0};case is.PATTERN101:return function(o,l){return o*l%2+o*l%3==0};case is.PATTERN110:return function(o,l){return(o*l%2+o*l%3)%2==0};case is.PATTERN111:return function(o,l){return(o*l%3+(o+l)%2)%2==0};default:throw"bad maskPattern:"+a}},s.getErrorCorrectPolynomial=function(a){let o=Ia([1],0);for(let l=0;l<a;l+=1)o=o.multiply(Ia([1,rs.gexp(l)],0));return o},s.getLengthInBits=function(a,o){if(1<=o&&o<10)switch(a){case nn.MODE_NUMBER:return 10;case nn.MODE_ALPHA_NUM:return 9;case nn.MODE_8BIT_BYTE:return 8;case nn.MODE_KANJI:return 8;default:throw"mode:"+a}else if(o<27)switch(a){case nn.MODE_NUMBER:return 12;case nn.MODE_ALPHA_NUM:return 11;case nn.MODE_8BIT_BYTE:return 16;case nn.MODE_KANJI:return 10;default:throw"mode:"+a}else if(o<41)switch(a){case nn.MODE_NUMBER:return 14;case nn.MODE_ALPHA_NUM:return 13;case nn.MODE_8BIT_BYTE:return 16;case nn.MODE_KANJI:return 12;default:throw"mode:"+a}else throw"type:"+o},s.getLostPoint=function(a){let o=a.getModuleCount(),l=0;for(let u=0;u<o;u+=1)for(let h=0;h<o;h+=1){let d=0,p=a.isDark(u,h);for(let _=-1;_<=1;_+=1)if(!(u+_<0||o<=u+_))for(let m=-1;m<=1;m+=1)h+m<0||o<=h+m||_==0&&m==0||p==a.isDark(u+_,h+m)&&(d+=1);d>5&&(l+=3+d-5)}for(let u=0;u<o-1;u+=1)for(let h=0;h<o-1;h+=1){let d=0;a.isDark(u,h)&&(d+=1),a.isDark(u+1,h)&&(d+=1),a.isDark(u,h+1)&&(d+=1),a.isDark(u+1,h+1)&&(d+=1),(d==0||d==4)&&(l+=3)}for(let u=0;u<o;u+=1)for(let h=0;h<o-6;h+=1)a.isDark(u,h)&&!a.isDark(u,h+1)&&a.isDark(u,h+2)&&a.isDark(u,h+3)&&a.isDark(u,h+4)&&!a.isDark(u,h+5)&&a.isDark(u,h+6)&&(l+=40);for(let u=0;u<o;u+=1)for(let h=0;h<o-6;h+=1)a.isDark(h,u)&&!a.isDark(h+1,u)&&a.isDark(h+2,u)&&a.isDark(h+3,u)&&a.isDark(h+4,u)&&!a.isDark(h+5,u)&&a.isDark(h+6,u)&&(l+=40);let c=0;for(let u=0;u<o;u+=1)for(let h=0;h<o;h+=1)a.isDark(h,u)&&(c+=1);let f=Math.abs(100*c/o/o-50)/5;return l+=f*10,l},s})(),rs=(function(){let i=new Array(256),t=new Array(256);for(let n=0;n<8;n+=1)i[n]=1<<n;for(let n=8;n<256;n+=1)i[n]=i[n-4]^i[n-5]^i[n-6]^i[n-8];for(let n=0;n<255;n+=1)t[i[n]]=n;let e={};return e.glog=function(n){if(n<1)throw"glog("+n+")";return t[n]},e.gexp=function(n){for(;n<0;)n+=255;for(;n>=256;)n-=255;return i[n]},e})(),Ia=function(i,t){if(typeof i.length>"u")throw i.length+"/"+t;let e=(function(){let s=0;for(;s<i.length&&i[s]==0;)s+=1;let r=new Array(i.length-s+t);for(let a=0;a<i.length-s;a+=1)r[a]=i[a+s];return r})(),n={};return n.getAt=function(s){return e[s]},n.getLength=function(){return e.length},n.multiply=function(s){let r=new Array(n.getLength()+s.getLength()-1);for(let a=0;a<n.getLength();a+=1)for(let o=0;o<s.getLength();o+=1)r[a+o]^=rs.gexp(rs.glog(n.getAt(a))+rs.glog(s.getAt(o)));return Ia(r,0)},n.mod=function(s){if(n.getLength()-s.getLength()<0)return n;let r=rs.glog(n.getAt(0))-rs.glog(s.getAt(0)),a=new Array(n.getLength());for(let o=0;o<n.getLength();o+=1)a[o]=n.getAt(o);for(let o=0;o<s.getLength();o+=1)a[o]^=rs.gexp(rs.glog(s.getAt(o))+r);return Ia(a,0).mod(s)},n},qd=(function(){let i=[[1,26,19],[1,26,16],[1,26,13],[1,26,9],[1,44,34],[1,44,28],[1,44,22],[1,44,16],[1,70,55],[1,70,44],[2,35,17],[2,35,13],[1,100,80],[2,50,32],[2,50,24],[4,25,9],[1,134,108],[2,67,43],[2,33,15,2,34,16],[2,33,11,2,34,12],[2,86,68],[4,43,27],[4,43,19],[4,43,15],[2,98,78],[4,49,31],[2,32,14,4,33,15],[4,39,13,1,40,14],[2,121,97],[2,60,38,2,61,39],[4,40,18,2,41,19],[4,40,14,2,41,15],[2,146,116],[3,58,36,2,59,37],[4,36,16,4,37,17],[4,36,12,4,37,13],[2,86,68,2,87,69],[4,69,43,1,70,44],[6,43,19,2,44,20],[6,43,15,2,44,16],[4,101,81],[1,80,50,4,81,51],[4,50,22,4,51,23],[3,36,12,8,37,13],[2,116,92,2,117,93],[6,58,36,2,59,37],[4,46,20,6,47,21],[7,42,14,4,43,15],[4,133,107],[8,59,37,1,60,38],[8,44,20,4,45,21],[12,33,11,4,34,12],[3,145,115,1,146,116],[4,64,40,5,65,41],[11,36,16,5,37,17],[11,36,12,5,37,13],[5,109,87,1,110,88],[5,65,41,5,66,42],[5,54,24,7,55,25],[11,36,12,7,37,13],[5,122,98,1,123,99],[7,73,45,3,74,46],[15,43,19,2,44,20],[3,45,15,13,46,16],[1,135,107,5,136,108],[10,74,46,1,75,47],[1,50,22,15,51,23],[2,42,14,17,43,15],[5,150,120,1,151,121],[9,69,43,4,70,44],[17,50,22,1,51,23],[2,42,14,19,43,15],[3,141,113,4,142,114],[3,70,44,11,71,45],[17,47,21,4,48,22],[9,39,13,16,40,14],[3,135,107,5,136,108],[3,67,41,13,68,42],[15,54,24,5,55,25],[15,43,15,10,44,16],[4,144,116,4,145,117],[17,68,42],[17,50,22,6,51,23],[19,46,16,6,47,17],[2,139,111,7,140,112],[17,74,46],[7,54,24,16,55,25],[34,37,13],[4,151,121,5,152,122],[4,75,47,14,76,48],[11,54,24,14,55,25],[16,45,15,14,46,16],[6,147,117,4,148,118],[6,73,45,14,74,46],[11,54,24,16,55,25],[30,46,16,2,47,17],[8,132,106,4,133,107],[8,75,47,13,76,48],[7,54,24,22,55,25],[22,45,15,13,46,16],[10,142,114,2,143,115],[19,74,46,4,75,47],[28,50,22,6,51,23],[33,46,16,4,47,17],[8,152,122,4,153,123],[22,73,45,3,74,46],[8,53,23,26,54,24],[12,45,15,28,46,16],[3,147,117,10,148,118],[3,73,45,23,74,46],[4,54,24,31,55,25],[11,45,15,31,46,16],[7,146,116,7,147,117],[21,73,45,7,74,46],[1,53,23,37,54,24],[19,45,15,26,46,16],[5,145,115,10,146,116],[19,75,47,10,76,48],[15,54,24,25,55,25],[23,45,15,25,46,16],[13,145,115,3,146,116],[2,74,46,29,75,47],[42,54,24,1,55,25],[23,45,15,28,46,16],[17,145,115],[10,74,46,23,75,47],[10,54,24,35,55,25],[19,45,15,35,46,16],[17,145,115,1,146,116],[14,74,46,21,75,47],[29,54,24,19,55,25],[11,45,15,46,46,16],[13,145,115,6,146,116],[14,74,46,23,75,47],[44,54,24,7,55,25],[59,46,16,1,47,17],[12,151,121,7,152,122],[12,75,47,26,76,48],[39,54,24,14,55,25],[22,45,15,41,46,16],[6,151,121,14,152,122],[6,75,47,34,76,48],[46,54,24,10,55,25],[2,45,15,64,46,16],[17,152,122,4,153,123],[29,74,46,14,75,47],[49,54,24,10,55,25],[24,45,15,46,46,16],[4,152,122,18,153,123],[13,74,46,32,75,47],[48,54,24,14,55,25],[42,45,15,32,46,16],[20,147,117,4,148,118],[40,75,47,7,76,48],[43,54,24,22,55,25],[10,45,15,67,46,16],[19,148,118,6,149,119],[18,75,47,31,76,48],[34,54,24,34,55,25],[20,45,15,61,46,16]],t=function(s,r){let a={};return a.totalCount=s,a.dataCount=r,a},e={},n=function(s,r){switch(r){case Pa.L:return i[(s-1)*4+0];case Pa.M:return i[(s-1)*4+1];case Pa.Q:return i[(s-1)*4+2];case Pa.H:return i[(s-1)*4+3];default:return}};return e.getRSBlocks=function(s,r){let a=n(s,r);if(typeof a>"u")throw"bad rs block @ typeNumber:"+s+"/errorCorrectionLevel:"+r;let o=a.length/3,l=[];for(let c=0;c<o;c+=1){let f=a[c*3+0],u=a[c*3+1],h=a[c*3+2];for(let d=0;d<f;d+=1)l.push(t(u,h))}return l},e})(),Yd=function(){let i=[],t=0,e={};return e.getBuffer=function(){return i},e.getAt=function(n){let s=Math.floor(n/8);return(i[s]>>>7-n%8&1)==1},e.put=function(n,s){for(let r=0;r<s;r+=1)e.putBit((n>>>s-r-1&1)==1)},e.getLengthInBits=function(){return t},e.putBit=function(n){let s=Math.floor(t/8);i.length<=s&&i.push(0),n&&(i[s]|=128>>>t%8),t+=1},e},Bv=function(i){let t=nn.MODE_NUMBER,e=i,n={};n.getMode=function(){return t},n.getLength=function(a){return e.length},n.write=function(a){let o=e,l=0;for(;l+2<o.length;)a.put(s(o.substring(l,l+3)),10),l+=3;l<o.length&&(o.length-l==1?a.put(s(o.substring(l,l+1)),4):o.length-l==2&&a.put(s(o.substring(l,l+2)),7))};let s=function(a){let o=0;for(let l=0;l<a.length;l+=1)o=o*10+r(a.charAt(l));return o},r=function(a){if("0"<=a&&a<="9")return a.charCodeAt(0)-48;throw"illegal char :"+a};return n},zv=function(i){let t=nn.MODE_ALPHA_NUM,e=i,n={};n.getMode=function(){return t},n.getLength=function(r){return e.length},n.write=function(r){let a=e,o=0;for(;o+1<a.length;)r.put(s(a.charAt(o))*45+s(a.charAt(o+1)),11),o+=2;o<a.length&&r.put(s(a.charAt(o)),6)};let s=function(r){if("0"<=r&&r<="9")return r.charCodeAt(0)-48;if("A"<=r&&r<="Z")return r.charCodeAt(0)-65+10;switch(r){case" ":return 36;case"$":return 37;case"%":return 38;case"*":return 39;case"+":return 40;case"-":return 41;case".":return 42;case"/":return 43;case":":return 44;default:throw"illegal char :"+r}};return n},Vv=function(i){let t=nn.MODE_8BIT_BYTE,e=i,n=Er.stringToBytes(i),s={};return s.getMode=function(){return t},s.getLength=function(r){return n.length},s.write=function(r){for(let a=0;a<n.length;a+=1)r.put(n[a],8)},s},Hv=function(i){let t=nn.MODE_KANJI,e=i,n=Er.stringToBytes;(function(a,o){let l=n(a);if(l.length!=2||(l[0]<<8|l[1])!=o)throw"sjis not supported."})("\u53CB",38726);let s=n(i),r={};return r.getMode=function(){return t},r.getLength=function(a){return~~(s.length/2)},r.write=function(a){let o=s,l=0;for(;l+1<o.length;){let c=(255&o[l])<<8|255&o[l+1];if(33088<=c&&c<=40956)c-=33088;else if(57408<=c&&c<=60351)c-=49472;else throw"illegal char at "+(l+1)+"/"+c;c=(c>>>8&255)*192+(c&255),a.put(c,13),l+=2}if(l<o.length)throw"illegal char at "+(l+1)},r},Zd=function(){let i=[],t={};return t.writeByte=function(e){i.push(e&255)},t.writeShort=function(e){t.writeByte(e),t.writeByte(e>>>8)},t.writeBytes=function(e,n,s){n=n||0,s=s||e.length;for(let r=0;r<s;r+=1)t.writeByte(e[r+n])},t.writeString=function(e){for(let n=0;n<e.length;n+=1)t.writeByte(e.charCodeAt(n))},t.toByteArray=function(){return i},t.toString=function(){let e="";e+="[";for(let n=0;n<i.length;n+=1)n>0&&(e+=","),e+=i[n];return e+="]",e},t},Gv=function(){let i=0,t=0,e=0,n="",s={},r=function(o){n+=String.fromCharCode(a(o&63))},a=function(o){if(o<0)throw"n:"+o;if(o<26)return 65+o;if(o<52)return 97+(o-26);if(o<62)return 48+(o-52);if(o==62)return 43;if(o==63)return 47;throw"n:"+o};return s.writeByte=function(o){for(i=i<<8|o&255,t+=8,e+=1;t>=6;)r(i>>>t-6),t-=6},s.flush=function(){if(t>0&&(r(i<<6-t),i=0,t=0),e%3!=0){let o=3-e%3;for(let l=0;l<o;l+=1)n+="="}},s.toString=function(){return n},s},Wv=function(i){let t=i,e=0,n=0,s=0,r={};r.read=function(){for(;s<8;){if(e>=t.length){if(s==0)return-1;throw"unexpected end of file./"+s}let l=t.charAt(e);if(e+=1,l=="=")return s=0,-1;if(l.match(/^\s$/))continue;n=n<<6|a(l.charCodeAt(0)),s+=6}let o=n>>>s-8&255;return s-=8,o};let a=function(o){if(65<=o&&o<=90)return o-65;if(97<=o&&o<=122)return o-97+26;if(48<=o&&o<=57)return o-48+52;if(o==43)return 62;if(o==47)return 63;throw"c:"+o};return r},$v=function(i,t){let e=i,n=t,s=new Array(i*t),r={};r.setPixel=function(c,f,u){s[f*e+c]=u},r.write=function(c){c.writeString("GIF87a"),c.writeShort(e),c.writeShort(n),c.writeByte(128),c.writeByte(0),c.writeByte(0),c.writeByte(0),c.writeByte(0),c.writeByte(0),c.writeByte(255),c.writeByte(255),c.writeByte(255),c.writeString(","),c.writeShort(0),c.writeShort(0),c.writeShort(e),c.writeShort(n),c.writeByte(0);let f=2,u=o(f);c.writeByte(f);let h=0;for(;u.length-h>255;)c.writeByte(255),c.writeBytes(u,h,255),h+=255;c.writeByte(u.length-h),c.writeBytes(u,h,u.length-h),c.writeByte(0),c.writeString(";")};let a=function(c){let f=c,u=0,h=0,d={};return d.write=function(p,_){if(p>>>_)throw"length over";for(;u+_>=8;)f.writeByte(255&(p<<u|h)),_-=8-u,p>>>=8-u,h=0,u=0;h=p<<u|h,u=u+_},d.flush=function(){u>0&&f.writeByte(h)},d},o=function(c){let f=1<<c,u=(1<<c)+1,h=c+1,d=l();for(let w=0;w<f;w+=1)d.add(String.fromCharCode(w));d.add(String.fromCharCode(f)),d.add(String.fromCharCode(u));let p=Zd(),_=a(p);_.write(f,h);let m=0,g=String.fromCharCode(s[m]);for(m+=1;m<s.length;){let w=String.fromCharCode(s[m]);m+=1,d.contains(g+w)?g=g+w:(_.write(d.indexOf(g),h),d.size()<4095&&(d.size()==1<<h&&(h+=1),d.add(g+w)),g=w)}return _.write(d.indexOf(g),h),_.write(u,h),_.flush(),p.toByteArray()},l=function(){let c={},f=0,u={};return u.add=function(h){if(u.contains(h))throw"dup key:"+h;c[h]=f,f+=1},u.size=function(){return f},u.indexOf=function(h){return c[h]},u.contains=function(h){return typeof c[h]<"u"},u};return r},Xv=function(i,t,e){let n=$v(i,t);for(let o=0;o<t;o+=1)for(let l=0;l<i;l+=1)n.setPixel(l,o,e(l,o));let s=Zd();n.write(s);let r=Gv(),a=s.toByteArray();for(let o=0;o<a.length;o+=1)r.writeByte(a[o]);return r.flush(),"data:image/gif;base64,"+r},Jd=Er,cS=Er.stringToBytes;var Tt=window.APP={CARDS:j,screen:"",battle:null},jd=()=>{if(vt.opt.q>=0)return vt.opt.q;try{let i=document.createElement("canvas").getContext("webgl2"),t=i.getExtension("WEBGL_debug_renderer_info"),e=t?i.getParameter(t.UNMASKED_RENDERER_WEBGL):"";if(/UHD|HD Graphics|N5100|N100|Mali|Adreno [3-5]|SwiftShader|llvmpipe/i.test(e)||(navigator.deviceMemory||8)<=4)return 1}catch{}return 2},Qd=matchMedia("(prefers-reduced-motion:reduce)").matches;async function qv(){try{Tt.board=new Jl(et("#gl"),{quality:jd(),auto:vt.opt.q<0,still:vt.opt.still||Qd})}catch{et("#load").innerHTML="<p>\uC774 \uAE30\uAE30\uC5D0\uC11C\uB294 3D \uD654\uBA74\uC744 \uC5F4 \uC218 \uC5C6\uC5B4\uC694. \uC6E8\uC77C\uC774\uB098 \uD06C\uB86C \uCD5C\uC2E0 \uBC84\uC804\uC73C\uB85C \uC5F4\uC5B4 \uC8FC\uC138\uC694.</p>";return}Tt.stage=new Kl(Tt.board),Tt.stage.select(Math.max(0,Le.indexOf(vt.sel.clim)),!0),Tt.board.alt=Tt.stage,Tt.resize=Cr,Cr(),addEventListener("resize",Cr),addEventListener("pointerdown",su,!0),addEventListener("keydown",su,!0),document.addEventListener("visibilitychange",()=>{document.hidden?Tt.board.stop():Tt.board.start()});try{await Promise.all([Dd(),Rs(Le[Tt.stage.sel]),Rs("common")])}catch{et("#load").innerHTML='<p>\uBAA8\uD615\uC744 \uBD88\uB7EC\uC624\uC9C0 \uBABB\uD588\uC5B4\uC694. \uC778\uD130\uB137 \uC5F0\uACB0\uC744 \uD655\uC778\uD558\uACE0 \uC0C8\uB85C \uACE0\uCCD0 \uC8FC\uC138\uC694.</p><button class="btn main" onclick="location.reload()">\uC0C8\uB85C \uACE0\uCE68</button>';return}Tt.board.start(),Tt.stage.fill(Tt.stage.sel),et("#load").classList.add("out"),setTimeout(()=>et("#load")?.remove(),400);let i=lu(new URLSearchParams(location.search).get("room")||(location.hash.startsWith("#room-")?location.hash.slice(6):""));if(En(),i.length===5){try{history.replaceState(null,"",location.pathname)}catch{}let e=ic();e&&e.code===i?ap(e):rp(i)}window.claude?.hot?.snapshot?.(()=>({s:Tt.screen}))}function Cr(){let i=Tt.board,t=innerWidth,e=innerHeight;i.layout(t,e),Tt.stage.layout(t,e,Tt.screen==="book"?t>e?.24:0:Tt.screen==="home"&&t>e?-0:0),document.body.classList.toggle("port",i.portrait),document.documentElement.style.setProperty("--u",Math.max(.62,Math.min(1.25,i.portrait?t/470:Math.min(t/1366,e/700))))}function Ai(i){Tt.screen=i;for(let t of wi(".scr"))t.hidden=t.id!==i;Cr(),i!=="battle"&&(Tt.board.alt=Tt.stage,i!=="book"&&Tt.stage.wheel(),Ar("home")),Tt.board.dirty=!0}function En(){Ai("home");let i=et("#home"),t=Tt.stage.sel,e=Le[t],n=Nt[e],s=!vt.tut,r=ic(),a=vt.last&&_n(vt.last.deck),o=ns(a)?a:null;i.innerHTML=`<header><h1>\uAE30\uD6C4 \uC6D0\uC815\uB300</h1><p>\uC138\uACC4 \uC5EC\uC12F \uAE30\uD6C4\uC758 \uB3D9\uBB3C\uACFC \uC637, \uC9D1\uC73C\uB85C \uACA8\uB8E8\uB294 \uCE74\uB4DC \uB300\uC804</p></header><nav class="tools">${document.fullscreenEnabled?`<button class="rb" data-a="full" aria-label="\uC804\uCCB4 \uD654\uBA74">${Rt("full")}</button>`:""}<button class="rb" data-a="set" aria-label="\uC124\uC815">${Rt("gear")}</button></nav><section class="cinfo"><h2 style="background:${n.dark}">${n.n}</h2><p>${n.line}</p><p class="sty">${n.style}.</p></section><div class="wheel" role="tablist" aria-label="\uAE30\uD6C4 \uACE0\uB974\uAE30">${Le.map((c,f)=>`<button role="tab" aria-selected="${f===t}" data-k="${f}" style="--c:${Nt[c].color};--d:${Nt[c].dark}">${Nt[c].n}</button>`).join("")}</div><div class="go">${s?'<button class="btn main big" data-a="tut">\uCC98\uC74C\uC774\uC5D0\uC694</button><button class="btn" data-a="play">\uBC14\uB85C \uB300\uC804\uD558\uAE30</button>':`${r?`<button class="btn go2" data-a="resume">${Rt("play")}\uD558\uB358 \uB300\uC804 \uC774\uC5B4\uD558\uAE30</button>`:o?`<button class="btn go2" data-a="again">${Rt("play")}<span>\uC9C0\uB09C\uBC88\uCC98\uB7FC \uBC14\uB85C \uC2DC\uC791<small>${Me(o.n)}, ${{easy:"\uC26C\uC6C0",normal:"\uBCF4\uD1B5",hard:"\uC5B4\uB824\uC6C0"}[vt.last.level]}</small></span></button>`:""}<button class="btn main big" data-a="play">\uB300\uC804\uD558\uAE30</button><button class="btn" data-a="deck">${Rt("deck")}\uB371 \uC9DC\uAE30</button><button class="btn" data-a="book">${Rt("book")}\uCE74\uB4DC \uB3C4\uAC10</button>`}</div>`,i.onclick=c=>{let f=c.target.closest("button");f&&(wt("tap"),f.dataset.k!=null&&(Tt.stage.select(+f.dataset.k),vt.sel.clim=Le[+f.dataset.k],qe(),En()),{tut:np,play:uc,deck:()=>Is(vt.sel.clim),book:()=>ip(vt.sel.clim),set:op,resume:Yv,full:Zv,again:()=>{Object.assign(Bt,vt.last),uu()}}[f.dataset.a]?.())};let l=null;i.onpointerdown=c=>{c.target.closest("button")||(l={x:c.clientX,m:0})},i.onpointermove=c=>{if(l){let f=c.clientX-l.x;l.x=c.clientX,l.m+=Math.abs(f),Tt.stage.drag(f)}},i.onpointerup=i.onpointerleave=()=>{if(l&&l.m>6){let c=Tt.stage.settle();vt.sel.clim=Le[c],qe(),En()}l=null}}var Ls=(i,t)=>(setTimeout(()=>{},0),`<header class="bar"><button class="rb" data-a="back" aria-label="\uB4A4\uB85C">${Rt("back")}</button><h1>${i}</h1></header>`),Bt={mode:"ai",level:"easy",clim:null,deck:null,foe:"any",two:[null,null],st:0};function uc(){Ai("modes");let i=et("#modes");i.classList.add("see"),i.innerHTML=Ls("\uB204\uAD6C\uC640 \uACA8\uB8F0\uAE4C\uC694?")+`<div class="mlist"><button class="mode" data-m="ai">${Rt("robot")}<b>\uCEF4\uD4E8\uD130\uC640</b><span>\uD63C\uC790 \uC5F0\uC2B5\uD574\uC694</span></button><button class="mode" data-m="hot">${Rt("two")}<b>\uD55C \uAE30\uAE30\uC5D0\uC11C \uB458\uC774</b><span>\uCC28\uB840\uB9C8\uB2E4 \uAE30\uAE30\uB97C \uB118\uACA8\uC918\uC694</span></button><button class="mode" data-m="net">${Rt("link")}<b>\uBC29 \uBC88\uD638\uB85C \uCE5C\uAD6C\uC640</b><span>\uAC01\uC790 \uC790\uAE30 \uAE30\uAE30\uB85C \uACA8\uB904\uC694</span></button></div>`,i.onclick=t=>{let e=t.target.closest("button");if(e){if(wt("tap"),e.dataset.a)return En();Bt.mode=e.dataset.m,Bt.mode==="net"?Pr():(Bt.st=0,Bt.two=[null,null],cu())}}}function tp(i,t="data-d"){return Le.map(e=>`<section class="dk" style="--c:${Nt[e].color};--d:${Nt[e].dark}"><h3>${Nt[e].n}</h3>${Tr(e).map(n=>{let s=!ns(n),r=[...new Set(n.ids)].filter(a=>j[a].t==="animal").sort((a,o)=>j[o].cost-j[a].cost)[0]||n.ids[0];return`<button ${t}="${Me(n.id)}" aria-pressed="${i===n.id}" ${s?"disabled":""}>${r?`<img src="${cn(r)}" alt="">`:""}<b>${Me(n.n)}</b><small>${s?`${n.ids.length}/${Kt.deck}\uC7A5`:Nt[e].style}</small></button>`}).join("")}</section>`).join("")}function cu(){Ai("modes"),et("#modes").classList.remove("see");let i=et("#modes"),t=Bt.mode==="hot";(!Bt.deck||!ns(_n(Bt.deck)))&&(Bt.deck="s:"+vt.sel.clim);let e=t?Bt.two[Bt.st]||"s:"+Le[(Le.indexOf(vt.sel.clim)+Bt.st)%6]:Bt.deck;i.innerHTML=Ls(t?`${Bt.st?"\uB450 \uBC88\uC9F8":"\uCCAB \uBC88\uC9F8"} \uC0AC\uB78C, \uB371\uC744 \uACE0\uB974\uC138\uC694`:"\uC5B4\uB290 \uB371\uC73C\uB85C \uACA8\uB8F0\uAE4C\uC694?")+`<div class="dks">${tp(e)}</div><footer class="ft2">${t?"":`<div class="seg" role="radiogroup" aria-label="\uC0C1\uB300 \uC2E4\uB825">${[["easy","\uC26C\uC6C0"],["normal","\uBCF4\uD1B5"],["hard","\uC5B4\uB824\uC6C0"]].map(([n,s])=>`<button role="radio" aria-checked="${Bt.level===n}" data-l="${n}">${s}</button>`).join("")}</div><label class="fsel">\uC0C1\uB300 \uAE30\uD6C4 <select id="foesel"><option value="any">\uC544\uBB34\uB098</option>${Le.map(n=>`<option value="${n}" ${Bt.foe===n?"selected":""}>${Nt[n].n}</option>`).join("")}</select></label>`}<button class="btn" data-a="ed">${Rt("edit")}\uB371 \uACE0\uCE58\uAE30</button><button class="btn main" data-a="go">${t&&!Bt.st?"\uB2E4\uC74C \uC0AC\uB78C":"\uC2DC\uC791\uD558\uAE30"}</button></footer>`,t&&(Bt.two[Bt.st]=e),et("#foesel")?.addEventListener("change",n=>{Bt.foe=n.target.value}),et(`[data-d="${CSS.escape(e)}"]`,i)?.scrollIntoView({block:"nearest"}),i.onclick=n=>{let s=n.target.closest("button");if(s){if(wt("tap"),s.dataset.a==="back")return t&&Bt.st?(Bt.st=0,cu()):uc();if(s.dataset.l&&(Bt.level=s.dataset.l,wi("[data-l]",i).forEach(r=>r.setAttribute("aria-checked",r===s))),s.dataset.d&&(t?Bt.two[Bt.st]=s.dataset.d:Bt.deck=s.dataset.d,wi("[data-d]",i).forEach(r=>r.setAttribute("aria-pressed",r===s))),s.dataset.a==="ed"){let r=_n(t?Bt.two[Bt.st]:Bt.deck);return r.base?Is(r.clim):hu(r)}s.dataset.a==="go"&&(t&&!Bt.st?(Bt.st=1,cu()):t?ep():uu())}}}async function Da(i){vt.sel.clim=i.clims[i.me??0],qe(),Ai("battle");let t=Ee('<div class="wait"><b>\uD310\uC744 \uD3BC\uCE58\uB294 \uC911</b></div>');document.body.append(t);try{await Tt.board.load(i.clims)}catch{return t.remove(),un("\uBAA8\uD615\uC744 \uBD88\uB7EC\uC624\uC9C0 \uBABB\uD588\uC5B4\uC694. \uC778\uD130\uB137 \uC5F0\uACB0\uC744 \uD655\uC778\uD574 \uC8FC\uC138\uC694."),En()}t.remove(),Tt.battle?.close(),Tt.battle=new lc(Tt,i),Tt.battle.begin()}function Yv(){let i=ic();if(!i)return En();if(i.code)return ap(i);Da({...i.o,state:i.g,log:i.log,resumed:!0,onend:fc})}var Zv=()=>{document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.().catch(()=>un("\uC774 \uD654\uBA74\uC5D0\uC11C\uB294 \uC804\uCCB4 \uD654\uBA74\uC744 \uC4F8 \uC218 \uC5C6\uC5B4\uC694."))};function uu(i){let t=_n(Bt.deck);vt.last={deck:Bt.deck,level:Bt.level,foe:Bt.foe};let e=i||(Bt.foe==="any"?Le.filter(n=>n!==t.clim)[Math.floor(Math.random()*5)]:Bt.foe);Da({mode:"ai",level:Bt.level,me:0,clims:[t.clim,e],decks:[t.ids,Tr(e)[0].ids],names:["\uB098","\uCEF4\uD4E8\uD130"],onend:fc})}function ep(){let[i,t]=Bt.two.map(_n);Da({mode:"hot",me:0,first:0,clims:[i.clim,t.clim],decks:[i.ids,t.ids],names:["\uCCAB \uBC88\uC9F8 \uD0D0\uD5D8\uAC00","\uB450 \uBC88\uC9F8 \uD0D0\uD5D8\uAC00"],onend:fc})}function np(){let i=Hd();Da({mode:"tut",tut:i,state:i.state,me:0,clims:["temperate","polar"],decks:[],names:["\uB098","\uC5F0\uC2B5 \uC0C1\uB300"],onend:async t=>{vt.tut=!0,qe(),Wn(`<h2>\uC6D0\uC815 \uC900\uBE44 \uB05D!</h2><p>\uC774 \uB124 \uAC00\uC9C0\uB9CC \uAE30\uC5B5\uD558\uBA74 \uB3FC\uC694.</p><ul class="rem"><li>${Rt("meat")}<span>\uC721\uC2DD\uB3D9\uBB3C\uC740 \uC790\uAE30\uBCF4\uB2E4 \uC791\uC740 \uB3D9\uBB3C\uC744 <b>\uD55C\uC785\uC5D0</b> \uBA39\uC5B4\uC694.</span></li><li>${Rt("plant")}<span>\uCD08\uC2DD\uB3D9\uBB3C\uC740 \uC791\uC740 \uC2DD\uBB3C\uC744 \uD55C\uC785\uC5D0 \uBA39\uC5B4\uC694.</span></li><li>${Rt("cloth")}<span><b>\uC637</b>\uC740 \uB098\uB97C \uB0A0\uC528\uC5D0\uC11C \uC9C0\uCF1C\uC694.</span></li><li>${Rt("house")}<span><b>\uC9D1</b>\uC740 \uC6B0\uB9AC \uD3B8 \uBAA8\uB450\uB97C \uB0A0\uC528\uC5D0\uC11C \uC9C0\uCF1C\uC694.</span></li></ul><div class="row"><button class="btn main" data-a="p">\uB300\uC804\uD558\uB7EC \uAC00\uAE30</button><button class="btn" data-a="h">\uCCAB \uD654\uBA74</button></div>`,e=>{t.close(),Tt.battle=null,e==="p"?uc():En()})}})}Tt.modal=Wn;Tt.battleMenu=i=>{Wn(`<h2>\uC7A0\uAE50 \uBA48\uCDA4</h2><div class="col"><button class="btn main" data-a="x">\uACC4\uC18D\uD558\uAE30</button><button class="btn" data-a="r">\uADDC\uCE59 \uBCF4\uAE30</button><button class="btn" data-a="s">\uC124\uC815</button>${i.o.net?`<button class="btn" data-a="m">${vt.mute?"\uCE5C\uAD6C \uC778\uC0AC\uB9D0 \uB2E4\uC2DC \uBCF4\uAE30":"\uCE5C\uAD6C \uC778\uC0AC\uB9D0 \uB044\uAE30"}</button>`:""}${i.o.net||i.o.tut?"":'<button class="btn" data-a="l">\uB098\uAC14\uB2E4\uAC00 \uB098\uC911\uC5D0 \uC774\uC5B4\uD558\uAE30</button>'}<button class="btn warn" data-a="q">${i.o.mode==="tut"?"\uBC30\uC6B0\uAE30 \uADF8\uB9CC\uB450\uAE30":"\uADF8\uB9CC\uB450\uAE30"}</button></div>`,t=>{if(t==="r"&&lp(),t==="s"&&op(),t==="m"&&(vt.mute=!vt.mute,qe()),t==="l"&&(i.store(),i.close(),Tt.battle=null,En()),t==="q"){if(i.o.net){i.o.net.quit();return}es(null),i.close(),Tt.battle=null,i.o.mode==="tut"&&(vt.tut=!0,qe()),En()}})};function fc(i,t){let e=i.g,n=i.view,s=e.P[n],r=i.o.mode==="hot";for(let p of new Set([...s.st.played,...r||i.o.mode==="ai"?e.P[1-n].st.played:[]]))vt.seen[p]=1;vt.games++,t&&!r&&(vt.wins++,vt.winBy[s.clim]=(vt.winBy[s.clim]||0)+1),qe(),Ar("home");let a=[...e.P[0].st.web,...e.P[1].st.web].slice(-4),o=new Set([...e.P[0].st.played,...e.P[1].st.played]),l=Gd.filter(p=>o.has(p[0])),c=l.filter(p=>!vt.stamp[p[0]]),f=(c.length?c:l)[Math.floor(Math.random()*(c.length||l.length))],u=r?He(e.P[e.win].name,"\uC774/\uAC00")+" \uC774\uACBC\uC5B4\uC694!":t?"\uC6D0\uC815 \uC131\uACF5!":"\uC544\uC27D\uAC8C \uC84C\uC5B4\uC694",h=e.quit?"\uC0C1\uB300\uAC00 \uB300\uC804\uC744 \uADF8\uB9CC\uB450\uC5C8\uC5B4\uC694.":r?"":t?`${Nt[s.clim].n} \uB371\uC73C\uB85C ${vt.winBy[s.clim]}\uBC88\uC9F8 \uC2B9\uB9AC\uC608\uC694.`:Jv(e,n),d=Ee(`<div class="ov result ${t||r?"win":"lose"}" style="--c:${Nt[r?e.P[e.win].clim:s.clim].color};--d:${Nt[r?e.P[e.win].clim:s.clim].dark}"><div class="rbox"><h2>${u}</h2>${h?`<p class="sub">${h}</p>`:""}<div class="rcol"><section><h3>\uC774\uBC88 \uD310\uC758 \uBA39\uC774\uC0AC\uC2AC</h3>${a.length?`<ul class="web">${a.map(([p,_])=>`<li><img src="${cn(_)}" alt=""><span>${j[_].n}</span><i>${Rt("back")}</i><img src="${cn(p)}" alt=""><span>${j[p].n}</span></li>`).join("")}</ul><small>\uD654\uC0B4\uD45C\uB294 \uBA39\uB294 \uCABD\uC744 \uAC00\uB9AC\uCF1C\uC694.</small>`:"<p>\uC544\uBB34\uB3C4 \uC7A1\uC544\uBA39\uD788\uC9C0 \uC54A\uC558\uC5B4\uC694. \uB2E4\uC74C\uC5D0\uB294 \uC791\uC740 \uB3D9\uBB3C\uC744 \uB178\uB824 \uBCF4\uC138\uC694.</p>"}</section><section class="qz">${f?`<h3>\uD55C \uAC00\uC9C0\uB9CC \uC0DD\uAC01\uD574 \uBD10\uC694</h3><div class="qq"><img src="${cn(f[0])}" alt=""><p>${f[1]}</p></div><div class="qa">${[0,1,2].sort(()=>Math.random()-.5).map(p=>`<button data-q="${p}">${f[2+p]}</button>`).join("")}</div>`:""}</section></div><div class="row"><button class="btn main" data-a="again">${i.o.net?"\uD55C \uD310 \uB354":"\uB2E4\uC2DC \uACA8\uB8E8\uAE30"}</button><button class="btn" data-a="home">\uCCAB \uD654\uBA74</button></div></div></div>`);document.body.append(d),d.onclick=p=>{let _=p.target.closest("button");if(_){if(_.dataset.q!=null){let m=_.dataset.q==="0";if(et(".qa .ok",d))return;if(m){_.classList.add("ok"),wt("stamp");let g=!vt.stamp[f[0]];vt.stamp[f[0]]=1,qe(),et(".qz",d).append(Ee(`<p class="ans"><b>\uB9DE\uC558\uC5B4\uC694!</b> ${j[f[0]].f}${g?" <em>\uB3C4\uAC10\uC5D0 \uB3C4\uC7A5\uC744 \uCC0D\uC5C8\uC5B4\uC694.</em>":""}</p>`))}else _.classList.add("no"),_.disabled=!0,wt("no");return}if(wt("tap"),_.dataset.a==="again"){if(i.o.net){_.disabled=!0,_.textContent="\uCE5C\uAD6C\uB97C \uAE30\uB2E4\uB9AC\uB294 \uC911",i.o.net.again(()=>{d.remove()});return}d.remove(),i.close(),i.o.mode==="ai"?uu():ep()}else{d.remove();let m=i.o.net;i.close(),m?.leave(),Tt.battle=null,En()}}},Tt.resultEl=d}function Jv(i,t){let e=i.P[t];return e.st.chill>e.st.saved+4?"\uB0A0\uC528\uC5D0 \uB9CE\uC774 \uB2E4\uCCE4\uC5B4\uC694. \uC54C\uB9DE\uC740 \uC637\uACFC \uC9D1\uC744 \uBA3C\uC800 \uCC59\uACA8 \uBCF4\uC138\uC694.":e.st.eat?"\uC9C0\uD0B4\uC774\uB85C \uB9C9\uACE0 \uD070 \uB3D9\uBB3C\uC744 \uB0B4\uBA74 \uB4A4\uC9D1\uC744 \uC218 \uC788\uC5B4\uC694.":"\uC721\uC2DD\uB3D9\uBB3C\uB85C \uC791\uC740 \uB3D9\uBB3C\uC744 \uC7A1\uC544\uBA39\uC73C\uBA74 \uD53C\uD574 \uC5C6\uC774 \uC774\uAE38 \uC218 \uC788\uC5B4\uC694."}function Is(i){Ai("decks"),vt.sel.clim=i,qe();let t=et("#decks");t.innerHTML=Ls("\uB371 \uC9DC\uAE30")+`<div class="ktabs">${Le.map(e=>`<button data-k="${e}" aria-pressed="${e===i}" style="--c:${Nt[e].color};--d:${Nt[e].dark}">${Nt[e].n}</button>`).join("")}</div><div class="dls"><p class="lead"><b>${Nt[i].n}</b> ${Nt[i].line} \uC774 \uB371\uC740 ${Nt[i].style}.<br>\uD0D0\uD5D8\uAC00\uC758 \uD798 <b>${Nt[i].power.n}</b>: ${Nt[i].power.season?"\uCC28\uB840\uB9C8\uB2E4 \uBD04, \uC5EC\uB984, \uAC00\uC744, \uACA8\uC6B8\uC758 \uD798\uC774 \uB3CC\uC544\uAC00\uBA70 \uB098\uC640\uC694":tc(i)} (\uD587\uBE5B 2)</p>${Tr(i).map(e=>`<article class="dl" style="--c:${Nt[i].color}"><div class="imgs">${[...new Set(e.ids)].sort((n,s)=>j[s].cost-j[n].cost).slice(0,5).map(n=>`<img src="${cn(n)}" alt="">`).join("")}</div><b>${Me(e.n)}</b><small>${e.base?"\uAE30\uBCF8 \uB371":ns(e)?"\uB0B4\uAC00 \uB9CC\uB4E0 \uB371":`\uC544\uC9C1 ${e.ids.length}/${Kt.deck}\uC7A5`}</small><div class="row">${e.base?`<button class="btn" data-n="${e.id}">\uC774 \uB371\uC744 \uBC14\uD0D5\uC73C\uB85C \uB9CC\uB4E4\uAE30</button>`:`<button class="btn" data-e="${Me(e.id)}">\uACE0\uCE58\uAE30</button><button class="btn ic1" data-c="${Me(e.id)}" aria-label="\uB371 \uBC88\uD638 \uBCF4\uAE30">${Rt("copy")}</button><button class="btn ic1" data-x="${Me(e.id)}" aria-label="\uB371 \uC9C0\uC6B0\uAE30">${Rt("close")}</button>`}</div></article>`).join("")}<div class="row"><button class="btn main" data-n="">${Rt("plus")}\uBE48 \uB371\uC5D0\uC11C \uC2DC\uC791</button><button class="btn" data-a="code">\uCE5C\uAD6C \uB371 \uBC88\uD638 \uB123\uAE30</button></div></div>`,t.onclick=e=>{let n=e.target.closest("button");if(!n)return;wt("tap");let s=n.dataset;if(s.a==="back")return En();if(s.k)return Is(s.k);if(s.n!=null){let r=s.n?_n(s.n).ids.slice():[],a={id:"d"+Date.now().toString(36),n:"\uB098\uC758 "+Nt[i].n+" \uB371",clim:i,ids:r};return vt.decks.push(a),qe(),hu(a)}if(s.e)return hu(_n(s.e));if(s.x)return Wn(`<h2>\uB371\uC744 \uC9C0\uC6B8\uAE4C\uC694?</h2><p>\u2018${Me(_n(s.x).n)}\u2019 \uB371\uC774 \uC0AC\uB77C\uC838\uC694. \uB418\uB3CC\uB9B4 \uC218 \uC5C6\uC5B4\uC694.</p><div class="row"><button class="btn warn" data-a="y">\uC9C0\uC6B0\uAE30</button><button class="btn" data-a="n">\uADF8\uB300\uB85C \uB450\uAE30</button></div>`,r=>{r==="y"&&(vt.decks=vt.decks.filter(a=>a.id!==s.x),qe(),Is(i))});if(s.c)return Kv(_n(s.c));s.a==="code"&&jv()}}function Kv(i){if(!ns(i))return un(`${Kt.deck}\uC7A5\uC744 \uB2E4 \uCC44\uC6B0\uBA74 \uB371 \uBC88\uD638\uAC00 \uC0DD\uACA8\uC694.`);let t=kd(i);Wn(`<h2>\uB371 \uBC88\uD638</h2><p>\uCE5C\uAD6C\uAC00 \u2018\uCE5C\uAD6C \uB371 \uBC88\uD638 \uB123\uAE30\u2019\uC5D0 \uBD99\uC5EC \uB123\uC73C\uBA74 \uB611\uAC19\uC740 \uB371\uC774 \uC0DD\uACA8\uC694.</p><textarea readonly rows="3" class="code">${t}</textarea><div class="row"><button class="btn main" data-a="c" data-stay>\uBCF5\uC0AC\uD558\uAE30</button><button class="btn" data-a="x">\uB2EB\uAE30</button></div>`,async e=>{if(e==="c")try{await navigator.clipboard.writeText(t),un("\uB371 \uBC88\uD638\uB97C \uBCF5\uC0AC\uD588\uC5B4\uC694.")}catch{et(".code").select(),un("\uBC88\uD638\uB97C \uAE38\uAC8C \uB20C\uB7EC \uBCF5\uC0AC\uD574 \uC8FC\uC138\uC694.")}})}function jv(){Wn('<h2>\uCE5C\uAD6C \uB371 \uBC88\uD638 \uB123\uAE30</h2><textarea rows="3" class="code" id="codein" placeholder="GH\uB85C \uC2DC\uC791\uD558\uB294 \uBC88\uD638" aria-label="\uB371 \uBC88\uD638"></textarea><p class="err" role="alert"></p><div class="row"><button class="btn main" data-a="ok" data-stay>\uB371 \uAC00\uC838\uC624\uAE30</button><button class="btn" data-a="x">\uB2EB\uAE30</button></div>',(i,t)=>{if(i!=="ok")return;let e=Od(et("#codein").value);if(!e){et(".err",t).textContent="\uBC88\uD638\uAC00 \uB9DE\uC9C0 \uC54A\uC544\uC694. GH\uBD80\uD130 \uB05D\uAE4C\uC9C0 \uB2E4\uC2DC \uBCF5\uC0AC\uD574 \uC8FC\uC138\uC694.";return}vt.decks.push({id:"d"+Date.now().toString(36),n:"\uCE5C\uAD6C\uC758 \uB371",...e}),qe(),t.remove(),un("\uCE5C\uAD6C\uC758 \uB371\uC744 \uAC00\uC838\uC654\uC5B4\uC694."),Is(e.clim)})}function hu(i){Ai("edit");let t=et("#edit"),e="all",n=0,s="",r=dn.filter(u=>j[u].c===i.clim||j[u].c==="common").sort((u,h)=>(j[u].c==="common")-(j[h].c==="common")||j[u].cost-j[h].cost);t.innerHTML=`<header class="bar"><button class="rb" data-a="back" aria-label="\uB4A4\uB85C">${Rt("back")}</button><input id="dname" maxlength="12" value="${Me(i.n)}" aria-label="\uB371 \uC774\uB984"><span class="cnt"></span></header><div class="fil" role="group" aria-label="\uC885\uB958 \uACE0\uB974\uAE30">${[["all","\uBAA8\uB450"],["animal","\uB3D9\uBB3C"],["plant","\uC2DD\uBB3C"],["cloth","\uC637"],["house","\uC9D1"],["food","\uC74C\uC2DD"],["life","\uC0DD\uD65C"],["nature","\uC790\uC5F0"]].map(([u,h])=>`<button data-f="${u}" aria-pressed="${u===e}">${h}</button>`).join("")}<label class="fnd">${Rt("find")}<input id="find" placeholder="\uCE74\uB4DC \uCC3E\uAE30" aria-label="\uCE74\uB4DC \uCC3E\uAE30" autocomplete="off"></label></div><div class="pool"></div><aside class="mydeck"><div class="curve"></div><ol></ol><div class="row"><button class="btn" data-a="auto">\uB098\uBA38\uC9C0 \uC790\uB3D9\uC73C\uB85C \uCC44\uC6B0\uAE30</button><button class="btn main" data-a="done">\uB2E4 \uB410\uC5B4\uC694</button></div></aside>`;let a=u=>i.ids.filter(h=>h===u).length,o=()=>{et(".pool",t).innerHTML=r.filter(u=>(e==="all"||j[u].t===e||e==="plant"&&j[u].t==="fungi")&&(!n||Math.min(7,Math.max(1,j[u].cost))===n)&&(!s||l(u).includes(s))).map(u=>`<button class="pc" data-i="${u}" aria-label="${j[u].n} \uB123\uAE30">${Qi(u,'<em class="cn"></em>')}</button>`).join("")||'<p class="none">\uB9DE\uB294 \uCE74\uB4DC\uAC00 \uC5C6\uC5B4\uC694. \uB0B1\uB9D0\uC774\uB098 \uC885\uB958\uB97C \uBC14\uAFD4 \uBCF4\uC138\uC694.</p>',c()},l=u=>{let h=j[u];return[h.n,h.r,Fa[h.t],...h.kw.map(d=>Pi[d].n),...h.res.map(d=>li[d].n),...Aa(h).map(d=>d[1]||""),h.t==="animal"?h.eats.includes("meat")?"\uC721\uC2DD":h.eats.includes("plant")?"\uCD08\uC2DD":"":""].join(" ").replace(/\s/g,"")},c=()=>{let u=i.ids,h=u.length>=Kt.deck;et(".cnt",t).innerHTML=`<b class="${h?"ok":""}">${u.length}</b>/${Kt.deck}\uC7A5`,wi(".pc",t).forEach(g=>{let w=a(g.dataset.i);et(".cn",g).textContent=w?w+"\uC7A5":"",g.classList.toggle("max",w>=Kt.copies||h)});let d=[...new Set(u)].sort((g,w)=>j[g].cost-j[w].cost||dn.indexOf(g)-dn.indexOf(w));et("ol",t).innerHTML=d.map(g=>`<li><button data-r="${g}" style="--c:${Ea(g).color}" aria-label="${j[g].n} \uD55C \uC7A5 \uBE7C\uAE30"><b>${j[g].cost}</b><img src="${cn(g)}" alt=""><span>${j[g].n}</span><em>${a(g)>1?"\xD72":""}</em></button></li>`).join("")||'<li class="none">\uC67C\uCABD \uCE74\uB4DC\uB97C \uB204\uB974\uBA74 \uC5EC\uAE30\uC5D0 \uB2F4\uACA8\uC694.</li>';let p=Array(8).fill(0);u.forEach(g=>p[Math.min(7,Math.max(1,j[g].cost))]++);let _=Math.max(4,...p);et(".curve",t).innerHTML=p.slice(1).map((g,w)=>`<button data-c="${w+1}" aria-pressed="${n===w+1}" aria-label="\uD587\uBE5B ${w+1} \uCE74\uB4DC\uB9CC \uBCF4\uAE30" style="--h:${g/_}"><b>${g||""}</b><s></s><span>${w+1}${w===6?"+":""}</span></button>`).join("");let m=["animal","cloth","house"]};o(),et("#dname").oninput=u=>{i.n=u.target.value.trim()||"\uB0B4 \uB371",qe()},et("#find").oninput=u=>{s=u.target.value.replace(/\s/g,""),o()};let f;t.onpointerover=u=>{if(u.pointerType!=="mouse")return;let h=u.target.closest("[data-r]");if(et(".hovc",t)?.remove(),h){let d=Ee(`<div class="hovc">${ts(h.dataset.r)}</div>`);d.style.top=Math.max(10,Math.min(innerHeight-330,h.getBoundingClientRect().top-120))+"px",t.append(d)}},t.onpointerdown=u=>{let h=u.target.closest(".pc,[data-r]");clearTimeout(f),h&&(f=setTimeout(()=>{h.dataset.hold=1,Kd(h.dataset.i||h.dataset.r)},480))},t.onpointerup=t.onpointercancel=t.onpointermove=u=>{(u.type!=="pointermove"||Math.abs(u.movementY)>3)&&clearTimeout(f)},t.oncontextmenu=u=>{let h=u.target.closest(".pc,[data-r]");h&&(u.preventDefault(),clearTimeout(f),Kd(h.dataset.i||h.dataset.r))},t.onclick=u=>{let h=u.target.closest("button");if(!h)return;if(h.dataset.hold){delete h.dataset.hold;return}let d=h.dataset;if(d.f)return e=d.f,wi("[data-f]",t).forEach(p=>p.setAttribute("aria-pressed",p===h)),wt("tap"),o();if(d.c)return n=n===+d.c?0:+d.c,wt("tap"),o();if(d.i){if(i.ids.length>=Kt.deck)return wt("no"),un("24\uC7A5\uC774 \uB2E4 \uCC3C\uC5B4\uC694. \uB2F4\uAE34 \uCE74\uB4DC\uB97C \uB20C\uB7EC \uD55C \uC7A5 \uBE7C\uC138\uC694.");if(a(d.i)>=Kt.copies)return wt("no"),un("\uAC19\uC740 \uCE74\uB4DC\uB294 \uB450 \uC7A5\uAE4C\uC9C0 \uB123\uC744 \uC218 \uC788\uC5B4\uC694.");i.ids.push(d.i),wt("pick")}if(d.r&&(i.ids.splice(i.ids.indexOf(d.r),1),wt("tap")),d.a==="auto"&&(Qv(i),wt("buff")),qe(),c(),d.a==="back"&&(wt("tap"),Is(i.clim)),d.a==="done"){wt("tap");let p=cs(i.clim,i.ids);p?un(p):(Bt.deck=i.id,un(`\u2018${i.n}\u2019 \uB371\uC744 \uC800\uC7A5\uD588\uC5B4\uC694.`),Is(i.clim))}}}function Qv(i){let t=Tr(i.clim)[0].ids,e=[...t,...dn.filter(s=>j[s].c===i.clim)],n=s=>i.ids.filter(r=>r===s).length;for(let s of e){if(i.ids.length>=Kt.deck)break;n(s)<Kt.copies&&n(s)<e.filter(r=>r===s).length&&i.ids.push(s)}}var Kd=i=>{wt("tap");let t=Ee(`<div class="ov peek">${ts(i,!0)}</div>`);document.body.append(t),setTimeout(()=>t.onclick=()=>t.remove(),60)};function ip(i,t){Ai("book");let e=et("#book"),n=dn.filter(f=>j[f].c===i),s=t||n[0],r=dn.length,a=dn.filter(f=>vt.seen[f]).length,o=[...Le,"common"];e.innerHTML=Ls("\uCE74\uB4DC \uB3C4\uAC10")+`<p class="prog"><b>${a}</b>/${r}\uC7A5 \uB9CC\uB0A8${Object.keys(vt.stamp).length?`, \uB3C4\uC7A5 <b>${Object.keys(vt.stamp).length}</b>\uAC1C`:""}</p><div class="ktabs">${o.map(f=>{let u=Nt[f]||Fs;return`<button data-k="${f}" aria-pressed="${f===i}" style="--c:${u.color};--d:${u.dark}">${u.n}</button>`}).join("")}</div><div class="bd"></div><div class="stripw"><div class="strip">${n.map(f=>`<button data-i="${f}" class="${vt.seen[f]?"sn":""} ${vt.stamp[f]?"st":""}" aria-label="${j[f].n}" style="--c:${Ea(f).color}"><img src="${cn(f)}" alt="" loading="lazy"><span>${j[f].n}</span></button>`).join("")}</div></div>`;let l=f=>{let u=j[f];wi("[data-i]",e).forEach(p=>p.setAttribute("aria-current",p.dataset.i===f));let h=rn(u.t)||u.t==="cloth"||u.t==="house",d=et(".bd",e);d.innerHTML=`<div class="bcard">${h?Qi(f):""}</div>${h?"":`<img class="bpic" src="${cn(f)}" alt="">`}<div class="bt"><h2>${u.n}</h2><p class="reg">${u.r}</p><p class="fact">${u.f}</p>${ec(f).length?`<ul>${ec(f).map(p=>`<li>${p}</li>`).join("")}</ul>`:""}${vt.stamp[f]?'<p class="stamp">\uD0D0\uAD6C \uB3C4\uC7A5</p>':""}</div>`,h||(et(".bcard",d).innerHTML=Qi(f)),Tt.stage.pedestal(f),Cr(),et(`[data-i="${f}"]`,e).scrollIntoView({block:"nearest",inline:"nearest"})};l(s);let c=null;e.onpointerdown=f=>{f.target.closest("button,.strip,.bt,.bcard")||(c=f.clientX)},e.onpointermove=f=>{c!=null&&(Tt.stage.drag(f.clientX-c),c=f.clientX)},e.onpointerup=e.onpointerleave=()=>{c=null},e.onclick=f=>{let u=f.target.closest("button");if(u){if(wt("tap"),u.dataset.a)return En();if(u.dataset.k)return ip(u.dataset.k);u.dataset.i&&l(u.dataset.i)}}}var Rr=null;function Pr(i){Ai("modes");let t=et("#modes");t.classList.remove("see"),(!Bt.deck||!ns(_n(Bt.deck)))&&(Bt.deck="s:"+vt.sel.clim);let e=_n(Bt.deck);t.innerHTML=Ls("\uBC29 \uBC88\uD638\uB85C \uCE5C\uAD6C\uC640")+`<div class="net"><label>\uBCC4\uBA85 <input id="nick" maxlength="8" value="${Me(vt.name)}" placeholder="\uC5EC\uB35F \uAE00\uC790\uAE4C\uC9C0" autocomplete="off"></label><small>\uC774\uB984 \uB300\uC2E0 \uBCC4\uBA85\uC744 \uC368 \uC8FC\uC138\uC694.</small><button class="mdk" data-a="dk" style="--c:${Nt[e.clim].color}"><span>\uB0B4 \uB371</span><b>${Me(e.n)}</b><em>${Nt[e.clim].n}</em><u>\uBC14\uAFB8\uAE30</u></button><div class="n2"><section><h3>\uBC29 \uB9CC\uB4E4\uAE30</h3><p>\uBC88\uD638\uB97C \uCE5C\uAD6C\uC5D0\uAC8C \uC54C\uB824 \uC8FC\uC138\uC694.</p><button class="btn main" data-a="mk">\uBC29 \uB9CC\uB4E4\uAE30</button></section><section><h3>\uB4E4\uC5B4\uAC00\uAE30</h3><input id="rcode" inputmode="numeric" maxlength="5" placeholder="\uB2E4\uC12F \uC790\uB9AC" aria-label="\uBC29 \uBC88\uD638"><button class="btn main" data-a="jn">\uB4E4\uC5B4\uAC00\uAE30</button></section></div><p class="err" role="alert">${i?Me(i):""}</p></div>`,t.onclick=n=>{let s=n.target.closest("button");if(!s)return;wt("tap"),vt.name=et("#nick")?.value.trim().slice(0,8)||vt.name,qe();let r=s.dataset.a;if(r==="back"&&uc(),r==="dk"&&ty(),r==="mk"&&ey(),r==="jn"){let a=lu(et("#rcode").value);if(a.length<5){et(".err",t).textContent="\uBC29 \uBC88\uD638 \uB2E4\uC12F \uC790\uB9AC\uB97C \uB123\uC5B4 \uC8FC\uC138\uC694.",et("#rcode").focus();return}rp(a)}}}function ty(){let i=et("#modes");i.innerHTML=Ls("\uB0B4 \uB371 \uACE0\uB974\uAE30")+`<div class="dks">${tp(Bt.deck)}</div>`,i.onclick=t=>{let e=t.target.closest("button");e&&(wt("tap"),e.dataset.d&&(Bt.deck=e.dataset.d),(e.dataset.d||e.dataset.a)&&Pr())}}var sp=()=>{(!Bt.deck||!ns(_n(Bt.deck)))&&(Bt.deck="s:"+vt.sel.clim);let i=_n(Bt.deck);return{name:vt.name||Nt[i.clim].n+" \uD0D0\uD5D8\uAC00",clim:i.clim,deck:i.ids}};function La(i){Ai("modes");let t=et("#modes");t.classList.remove("see"),t.innerHTML=Ls("\uBC29 \uBC88\uD638\uB85C \uCE5C\uAD6C\uC640")+`<div class="net wt">${i}</div>`,t.onclick=e=>{e.target.closest("[data-a=back]")&&(Rr?.close(),Rr=null,Pr())}}async function ey(){La("<h2>\uBC29\uC744 \uB9CC\uB4DC\uB294 \uC911</h2>");let i;try{i=await hc();let t=await i.create(sp());Rr=fu(i);let e=i.kind==="fire"&&/^https?:/.test(location.protocol)?location.origin+location.pathname+"?room="+t:"",n="";if(e){let s=Jd(0,"M");s.addData(e),s.make(),n=`<div class="qr">${s.createSvgTag({cellSize:5,margin:2,scalable:!0})}</div>`}La(`<h2>\uBC29 \uBC88\uD638</h2><p class="num">${t}</p>${n}<p>\uCE5C\uAD6C\uAC00 \uC774 \uBC88\uD638\uB97C \uB123\uC73C\uBA74 \uBC14\uB85C \uC2DC\uC791\uD574\uC694.${n?" QR\uC744 \uCC0D\uC5B4\uB3C4 \uB3FC\uC694.":""}</p><p class="dots">\uCE5C\uAD6C\uB97C \uAE30\uB2E4\uB9AC\uB294 \uC911</p>`)}catch(t){i?.close?.(),Pr(Ra(t).message)}}async function rp(i){La("<h2>\uBC29\uC5D0 \uB4E4\uC5B4\uAC00\uB294 \uC911</h2>");let t;try{t=await hc(),await t.join(i,sp()),Rr=fu(t),La('<h2>\uB4E4\uC5B4\uC654\uC5B4\uC694</h2><p class="dots">\uACE7 \uC2DC\uC791\uD574\uC694</p>')}catch(e){t?.close?.(),Pr(Ra(e).message)}}async function ap(i){La("<h2>\uD558\uB358 \uB300\uC804\uC73C\uB85C \uB3CC\uC544\uAC00\uB294 \uC911</h2>");let t;try{if(t=await hc(),!t.resume)throw new Error("\uC774 \uD654\uBA74\uC5D0\uC11C\uB294 \uB3CC\uC544\uAC08 \uC218 \uC5C6\uC5B4\uC694.");await t.resume(i.code),Rr=fu(t,!0)}catch(e){t=null,es(null),Pr(Ra(e).message)}}function fu(i,t){let e={r:i,n:-1,B:null,off:null,L:[],used:0,hd:null,st:!!t},n=null,s=null,r=0,a=0,o=0,l=i.host?0:1,c=async(p,_)=>{if(p<=e.n||!n||!s)return;e.n=p,e.L=[],e.qd=!1,e.asks=!1,e.off?.(),Tt.resultEl&&(Tt.resultEl.remove(),Tt.resultEl=null);let m={mode:"net",me:l,seed:_.seed,first:_.first,clims:[n.clim,s.clim],decks:[n.deck,s.deck],names:[n.name,s.name],onend:fc,net:u},g=[];try{g=await i.past(p)}catch{}let w=ks({seed:m.seed,first:m.first,climates:m.clims,decks:m.decks,names:m.names,mull:!0}),C=0;for(let b of[0,1])g[980+b]&&pn(w,{k:"mull",p:b,x:g[980+b].a.x||[]});for(;g[C]&&zs(w,g[C].a);)pn(w,g[C++].a);w.ev=[],e.used=C,m.state=w,m.resumed=C>0||!!g[980+l],i.kind==="fire"&&es({code:i.code,at:Date.now()}),Da(m).then(()=>{e.B=Tt.battle,e.off=i.acts(p,b=>{e.L=b,b[900]&&!b[900].me&&!e.asks&&(e.asks=!0,Tt.resultEl&&un("\uCE5C\uAD6C\uAC00 \uD55C \uD310 \uB354 \uD558\uACE0 \uC2F6\uC5B4 \uD574\uC694.")),f(),u.pump()}),d()})},f=()=>{let p=Tt.battle,_=e.L,m=1-l;if(!p||p.o.net!==u||p.g.over)return;let g=_[980+m];g&&!g.me&&Array.isArray(g.a.x)&&p.peerMull(g.a.x);let w=_[990+m];w&&!w.me&&!e.qd&&(e.qd=!0,p.do({k:"quit",p:m},!0))},u={mull(p){i.send(e.n,980+l,{k:"mull",x:p}).catch(()=>un("\uBCF4\uB0B4\uC9C0 \uBABB\uD588\uC5B4\uC694. \uC778\uD130\uB137 \uC5F0\uACB0\uC744 \uD655\uC778\uD574 \uC8FC\uC138\uC694.")),h()},say(p){i.emote(p).catch(()=>{})},send(p){let _={...p};e.mine||={},i.send(e.n,e.used,_).catch(()=>un("\uBCF4\uB0B4\uC9C0 \uBABB\uD588\uC5B4\uC694. \uC778\uD130\uB137 \uC5F0\uACB0\uC744 \uD655\uC778\uD574 \uC8FC\uC138\uC694.")),e.used++,h()},async pump(){let p=Tt.battle;if(!p||p.o.net!==u||p.dead||p.busy)return;let _=e.L[e.used];if(_){if(_.me)return e.used++,u.pump();if(e.used++,p.g.cur!==l){if(!zs(p.g,_.a)){un("\uB450 \uD654\uBA74\uC774 \uC11C\uB85C \uB2EC\uB77C\uC84C\uC5B4\uC694. \uC0C8 \uD310\uC744 \uC2DC\uC791\uD574 \uC8FC\uC138\uC694.");return}h(),p.do(_.a,!0)}}},quit(){i.send(e.n,990+l,{k:"quit"}).catch(()=>{});let p=Tt.battle;p.busy=!1,p.do({k:"quit",p:l},!0)},again(p){e.hd=p,i.host?i.start(e.n+1,{seed:Math.random()*2**31|0,first:1-(e.first??0)}):i.send(e.n,900,{k:"again"}).catch(()=>{}),i.host&&(e.first=1-(e.first??0))},leave(){es(null),e.close(),Rr=null},close(){}},h=()=>{o=100},d=()=>{clearInterval(a),h(),a=setInterval(()=>{let p=Tt.battle;if(!p||p.o.net!==u||p.g.over||p.g.mull)return;o--;let _=p.g.cur===l;if(p.H){let m=et(".timer",p.root);m||(m=Ee('<div class="timer"><i></i><b></b></div>'),p.root.append(m)),m.classList.toggle("on",o<=25),m.style.setProperty("--t",Math.max(0,o)/25),et("b",m).textContent=o<=25?Math.max(0,o):""}o<=0&&_&&p.mine()&&p.end(!0),r&&Date.now()-r>45e3&&!e.asked&&(e.asked=!0,Wn('<h2>\uCE5C\uAD6C\uC758 \uC5F0\uACB0\uC774 \uB04A\uACBC\uC5B4\uC694</h2><p>45\uCD08 \uB3D9\uC548 \uB3CC\uC544\uC624\uC9C0 \uC54A\uC558\uC5B4\uC694.</p><div class="row"><button class="btn main" data-a="w">\uC870\uAE08 \uB354 \uAE30\uB2E4\uB9AC\uAE30</button><button class="btn" data-a="f">\uC774\uAE34 \uAC83\uC73C\uB85C \uB05D\uB0B4\uAE30</button></div>',m=>{m==="f"?(p.busy=!1,p.do({k:"quit",p:1-l},!0)):(r=Date.now(),e.asked=!1)}))},1e3)};return i.peers((p,_)=>{n=p||n,s=_||s,n&&s&&i.host&&e.n<0&&!e.st&&(e.st=!0,e.qd=!1,e.first=Math.random()<.5?0:1,i.start(0,{seed:Math.random()*2**31|0,first:e.first})),e.pend&&c(...e.pend)}),i.games((p,_)=>{e.pend=[p,_],c(p,_)}),i.emotes(p=>{let _=Tt.battle;_&&_.o.net===u&&_.heard(p)}),i.online(p=>{!n||!s||(p?r&&(r=0,e.asked=!1):r||(r=Date.now(),Tt.battle&&Tt.battle.o.net===u&&un("\uCE5C\uAD6C\uC758 \uC5F0\uACB0\uC774 \uC7A0\uAE50 \uB04A\uACBC\uC5B4\uC694. \uAE30\uB2E4\uB9AC\uB294 \uC911\uC774\uC5D0\uC694.")))}),e.close=()=>{clearInterval(a),e.off?.(),i.close()},e}function Wn(i,t){et(".ov.md")?.remove();let e=Ee(`<div class="ov md"><div class="mbox" role="dialog" aria-modal="true">${i}</div></div>`);return document.body.append(e),et("button",e)?.focus({preventScroll:!0}),e.onclick=n=>{let s=n.target.closest("button[data-a]");s&&(wt("tap"),s.dataset.stay==null&&e.remove(),t?.(s.dataset.a,e))},e}function un(i){et(".toast")?.remove();let t=Ee(`<div class="toast" role="status">${Me(i)}</div>`);document.body.append(t),setTimeout(()=>t.remove(),2600)}function op(){let i=vt.opt,t=(s,r)=>`<label class="rng">${r}<input type="range" min="0" max="10" value="${i[s]}" data-o="${s}"></label>`,e=(s,r,a)=>`<label class="chk"><input type="checkbox" data-o="${s}" ${i[s]?"checked":""}><span>${r}<small>${a}</small></span></label>`,n=Wn(`<h2>\uC124\uC815</h2>${t("sfx","\uD6A8\uACFC\uC74C")}${t("bgm","\uC74C\uC545")}${e("fast","\uBE60\uB974\uAC8C \uBCF4\uAE30","\uC6C0\uC9C1\uC784\uC744 \uC9E7\uAC8C \uBCF4\uC5EC \uC918\uC694")}${e("still","\uC6C0\uC9C1\uC784 \uC904\uC774\uAE30","\uD754\uB4E4\uB9BC\uACFC \uC228\uC26C\uAE30\uB97C \uAEBC\uC694")}${e("autoend","\uCC28\uB840 \uC800\uC808\uB85C \uB05D\uB0B4\uAE30","\uD560 \uC77C\uC774 \uC5C6\uC73C\uBA74 \uC54C\uC544\uC11C \uCC28\uB840\uB97C \uB118\uACA8\uC694")}<label class="rng">\uD654\uC9C8<select data-o="q"><option value="-1">\uC54C\uC544\uC11C</option><option value="0">\uAC00\uBCCD\uAC8C</option><option value="1">\uBCF4\uD1B5</option><option value="2">\uACF1\uAC8C</option></select></label><div class="col"><button class="btn" data-a="r">\uADDC\uCE59 \uBCF4\uAE30</button>${Tt.screen==="home"?'<button class="btn" data-a="t">\uCC98\uC74C \uBC30\uC6B0\uAE30 \uB2E4\uC2DC \uD558\uAE30</button><button class="btn" data-a="g">\uC120\uC0DD\uB2D8\uAED8</button><button class="btn warn" data-a="w">\uAE30\uB85D \uC9C0\uC6B0\uAE30</button>':""}<button class="btn main" data-a="x">\uB2EB\uAE30</button></div>`,s=>{s==="r"&&lp(),s==="t"&&np(),s==="g"&&ny(),s==="w"&&Wn('<h2>\uAE30\uB85D\uC744 \uBAA8\uB450 \uC9C0\uC6B8\uAE4C\uC694?</h2><p>\uB0B4\uAC00 \uB9CC\uB4E0 \uB371, \uB3C4\uAC10 \uAE30\uB85D, \uC124\uC815\uC774 \uC774 \uAE30\uAE30\uC5D0\uC11C \uC0AC\uB77C\uC838\uC694. \uB418\uB3CC\uB9B4 \uC218 \uC5C6\uC5B4\uC694.</p><div class="row"><button class="btn warn" data-a="y">\uBAA8\uB450 \uC9C0\uC6B0\uAE30</button><button class="btn" data-a="n">\uADF8\uB300\uB85C \uB450\uAE30</button></div>',r=>{r==="y"&&(Ud(),En())})});et("select",n).value=i.q,n.oninput=s=>{let r=s.target.dataset.o;r&&(i[r]=s.target.type==="checkbox"?s.target.checked:+s.target.value,qe(),ru(),r==="sfx"&&wt("tap"),r==="still"&&(Tt.board.still=i.still||Qd),r==="q"&&(Tt.board.auto=i.q<0,Tt.board.q=jd(),Tt.board.r.shadowMap.enabled=Tt.board.q>0,Tt.board.mat.needsUpdate=!0,Cr(),Tt.board.shadow=Tt.board.dirty=!0))}}function lp(){Wn(`<h2>\uADDC\uCE59</h2><div class="rul"><p>\uC0C1\uB300 \uD0D0\uD5D8\uAC00\uC758 \uCCB4\uB825 ${Kt.hp}\uC744 \uBA3C\uC800 0\uC73C\uB85C \uB9CC\uB4E4\uBA74 \uC774\uACA8\uC694.</p><h3>\uB0B4 \uCC28\uB840\uC5D0 \uD558\uB294 \uC77C</h3><ul><li>\uD587\uBE5B${Rt("sun")}\uB9CC\uD07C \uCE74\uB4DC\uB97C \uB0B4\uC694. \uD587\uBE5B\uC740 \uCC28\uB840\uB9C8\uB2E4 \uD558\uB098\uC529 \uB298\uC5B4 ${Kt.sunMax}\uAE4C\uC9C0 \uCEE4\uC838\uC694.</li><li>\uD310\uC5D0 \uC788\uB294 \uB3D9\uBB3C\uB85C \uACF5\uACA9\uD574\uC694. \uBC29\uAE08 \uB098\uC628 \uB3D9\uBB3C\uC740 \uB2E4\uC74C \uCC28\uB840\uBD80\uD130 \uACF5\uACA9\uD574\uC694.</li><li>\uD587\uBE5B ${Kt.powerCost}\uB85C \uD0D0\uD5D8\uAC00\uC758 \uD798\uC744 \uD55C \uBC88 \uC4F8 \uC218 \uC788\uC5B4\uC694.</li></ul><h3>\uD55C\uC785\uC5D0 \uBA39\uAE30</h3><p>\uC721\uC2DD\uB3D9\uBB3C\uC740 \uC790\uAE30\uBCF4\uB2E4 \uC791\uC740 \uB3D9\uBB3C\uC744, \uCD08\uC2DD\uB3D9\uBB3C\uC740 \uC791\uC740 \uC2DD\uBB3C\uC744 \uD53C\uD574 \uC5C6\uC774 \uBC14\uB85C \uC4F0\uB7EC\uB728\uB824\uC694.</p><h3>\uB0A0\uC528</h3><p>\uB0A0\uC528\uAC00 \uBC14\uB00C\uBA74 \uCC28\uB840\uB97C \uB05D\uB0BC \uB54C\uB9C8\uB2E4 \uADF8 \uB0A0\uC528\uB97C \uACAC\uB514\uC9C0 \uBABB\uD558\uB294 \uCE5C\uAD6C\uAC00 \uD53C\uD574 1\uC744 \uBC1B\uC544\uC694. \uC637\uC740 \uB098\uB97C, \uC9D1\uC740 \uC6B0\uB9AC \uD3B8 \uBAA8\uB450\uB97C \uC9C0\uCF1C \uC918\uC694.</p><h3>\uCE74\uB4DC\uC5D0 \uC801\uD78C \uD798</h3><ul class="kws">${Object.entries(Pi).map(([i,t])=>`<li>${Rt(i)}<b>${t.n}</b> ${t.d}</li>`).join("")}<li>${Rt("cold")}<b>\uB208\uC5D0 \uAC07\uD798</b> \uB2E4\uC74C \uC790\uAE30 \uCC28\uB840\uC5D0 \uACF5\uACA9\uD558\uC9C0 \uBABB\uD574\uC694.</li></ul><h3>\uCE74\uB4DC \uC790\uC138\uD788 \uBCF4\uAE30</h3><p>\uCE74\uB4DC\uB098 \uB9D0\uC744 \uAE38\uAC8C \uB204\uB974\uAC70\uB098 \uB9C8\uC6B0\uC2A4 \uC624\uB978\uCABD \uB2E8\uCD94\uB85C \uB204\uB974\uC138\uC694. \uB9C8\uC6B0\uC2A4\uB97C \uC62C\uB824 \uB450\uC5B4\uB3C4 \uBCF4\uC5EC\uC694.</p><h3>\uD3B8\uD558\uAC8C \uD558\uAE30</h3><ul><li>\uCE74\uB4DC\uB97C \uB450 \uBC88 \uB204\uB974\uBA74 \uBC14\uB85C \uB098\uAC00\uC694. \uB04C\uB2E4\uAC00 \uC624\uB978\uCABD \uB2E8\uCD94\uB97C \uB204\uB974\uBA74 \uCDE8\uC18C\uB3FC\uC694.</li><li>\uACF5\uACA9\uD558\uAE30 \uC804\uC5D0 \uC0C1\uB300 \uC704\uB85C \uAC00\uC838\uAC00\uBA74 \uACB0\uACFC\uB97C \uBBF8\uB9AC \uBCF4\uC5EC \uC918\uC694. \uD574\uACE8\uC740 \uC4F0\uB7EC\uC9C4\uB2E4\uB294 \uB73B\uC774\uC5D0\uC694.</li><li>\uC798\uBABB \uB0C8\uB2E4\uBA74 \uB418\uB3CC\uB9AC\uAE30\uB97C \uB204\uB974\uC138\uC694. \uC0C8 \uCE74\uB4DC\uB97C \uBF51\uC558\uAC70\uB098 \uC6B0\uC5F0\uC774 \uB07C\uC5C8\uC73C\uBA74 \uB418\uB3CC\uB9B4 \uC218 \uC5C6\uC5B4\uC694.</li><li>\uD587\uBE5B\uC744 \uB204\uB974\uBA74 \uB371\uC5D0 \uB0A8\uC740 \uCE74\uB4DC\uAC00 \uBCF4\uC5EC\uC694.</li><li>\uC0C1\uB300 \uCC28\uB840\uC5D0 \uD654\uBA74\uC744 \uB204\uB974\uBA74 \uBE68\uB9AC \uC9C0\uB098\uAC00\uC694.</li></ul><h3>\uB2E8\uCD95\uD0A4</h3><p>1~9 \uCE74\uB4DC \uACE0\uB974\uAE30, \uC2A4\uD398\uC774\uC2A4\uB098 E \uCC28\uB840 \uB05D\uB0B4\uAE30, Q \uD0D0\uD5D8\uAC00\uC758 \uD798, Z \uB418\uB3CC\uB9AC\uAE30, H \uB3C4\uC6C0\uB9D0, D \uB0A8\uC740 \uB371, L \uAE30\uB85D, Esc \uCDE8\uC18C</p></div><button class="btn main" data-a="x">\uC54C\uACA0\uC5B4\uC694</button>`)}function ny(){Wn('<h2>\uC120\uC0DD\uB2D8\uAED8</h2><div class="rul"><p>2022 \uAC1C\uC815 \uC0AC\uD68C\uACFC [6\uC0AC10-02] \u2018\uC138\uACC4\uC758 \uB2E4\uC591\uD55C \uAE30\uD6C4\uB97C \uC54C\uC544\uBCF4\uACE0 \uAE30\uD6C4 \uD658\uACBD\uACFC \uC778\uAC04\uC0DD\uD65C \uAC04\uC758 \uAD00\uACC4\uB97C \uD0D0\uAD6C\uD55C\uB2E4\u2019\uC640 \uC774\uC5B4\uC9C0\uB294 \uAC8C\uC784\uC774\uC5D0\uC694. \uACFC\uD559\uC758 \uBA39\uC774 \uAD00\uACC4\uB3C4 \uC804\uD22C \uADDC\uCE59\uC5D0 \uB4E4\uC5B4 \uC788\uC5B4\uC694.</p><h3>40\uBD84 \uC218\uC5C5\uC5D0 \uC4F4\uB2E4\uBA74</h3><ul><li>7\uBD84: \u2018\uCC98\uC74C\uC774\uC5D0\uC694\u2019\uB85C \uAC01\uC790 \uADDC\uCE59 \uC775\uD788\uAE30</li><li>8\uBD84: \uAE30\uD6C4\uB97C \uD558\uB098 \uACE8\uB77C \uB3C4\uAC10\uC5D0\uC11C \uC637\uACFC \uC9D1 \uC77D\uAE30</li><li>18\uBD84: \uC9DD\uACFC \uB300\uC804(\uD55C \uD310\uC5D0 8\uBD84 \uC548\uD30E)</li><li>7\uBD84: \u2018\uC65C \uC774\uACF3 \uC0AC\uB78C\uB4E4\uC740 \uC774\uB807\uAC8C \uC0B4\uAE4C?\u2019 \uC774\uC57C\uAE30 \uB098\uB204\uAE30</li></ul><h3>\uC54C\uC544 \uB450\uC138\uC694</h3><ul><li>\uBAA8\uB4E0 \uCE74\uB4DC\uB294 \uCC98\uC74C\uBD80\uD130 \uC5F4\uB824 \uC788\uC5B4\uC694. \uBF51\uAE30\uB098 \uACB0\uC81C, \uC21C\uC704\uAC00 \uC5C6\uC5B4\uC694.</li><li>\uAE30\uB85D\uC740 \uD559\uC0DD \uAE30\uAE30\uC5D0\uB9CC \uB0A8\uC544\uC694. \uBC29 \uB300\uC804\uC5D0\uC11C\uB294 \uBCC4\uBA85\uACFC \uB371\uB9CC \uC624\uAC00\uACE0, \uBC29\uC744 \uB2EB\uC73C\uBA74 \uC9C0\uC6CC\uC838\uC694.</li><li>\uCE74\uB4DC\uC758 \uC637\uACFC \uC9D1\uC740 \uC804\uD1B5\uBB38\uD654\uB97C \uC18C\uAC1C\uD55C \uAC70\uC608\uC694. \uC9C0\uAE08 \uADF8\uACF3 \uC0AC\uB78C\uB4E4\uC774 \uBAA8\uB450 \uADF8\uB807\uAC8C \uC0B4\uC9C0\uB294 \uC54A\uB294\uB2E4\uB294 \uC810\uC744 \uD568\uAED8 \uC774\uC57C\uAE30\uD574 \uC8FC\uC138\uC694.</li><li>\uACE0\uC0B0 \uAE30\uD6C4\uB294 \uC0AC\uB294 \uBAA8\uC2B5\uC774 \uB69C\uB837\uD574 \uB530\uB85C \uB098\uB204\uC5C8\uC5B4\uC694.</li></ul></div><button class="btn main" data-a="x">\uB2EB\uAE30</button>')}qv();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
