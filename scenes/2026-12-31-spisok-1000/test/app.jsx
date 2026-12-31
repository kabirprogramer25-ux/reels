import React,{Profiler} from 'react';
import {flushSync} from 'react-dom';
import {createRoot} from 'react-dom/client';
import {ScrollView,FlatList,View,Text,Pressable} from 'react-native';
const N=+(new URLSearchParams(location.search).get('n')||1000);
const mode=new URLSearchParams(location.search).get('m');
const goods=Array.from({length:N},(_,i)=>({id:String(i+1),name:'Товар '+(i+1),price:(i*37)%900+90}));
window.renders=0;
function Card({item}){window.renders++;return <View testID="card" style={{height:96,flexDirection:'row',alignItems:'center',padding:12,borderBottomWidth:1}}>
 <View style={{width:72,height:72,borderRadius:12,backgroundColor:'#ddd',marginRight:12}}/>
 <View style={{flex:1}}><Text style={{fontSize:18}}>{item.name}</Text><Text>{item.price} сомони</Text></View>
 <Pressable><Text>В корзину</Text></Pressable></View>}
const box={height:800};
const Before=()=><View style={box}>
<ScrollView>
  {goods.map(g => (
    <Card key={g.id} item={g} />
  ))}
</ScrollView>
</View>;
const After=()=><View style={box}>
<FlatList
  data={goods}
  keyExtractor={g => g.id}
  renderItem={({ item }) => (
    <Card item={item} />
  )}
/>
</View>;
window.go=()=>new Promise(r=>{const root=createRoot(document.getElementById('r'));const t=performance.now();flushSync(()=>root.render(mode==='before'?<Before/>:<After/>));document.body.offsetHeight;const js=performance.now()-t;requestAnimationFrame(()=>setTimeout(()=>r({js,paint:performance.now()-t,first:window.renders}),0))});
window.cards=()=>document.querySelectorAll('[data-testid=card]').length;
