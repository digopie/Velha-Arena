import React,{useEffect,useState} from 'react';
import { SafeAreaView, Text, View, StatusBar, ActivityIndicator } from 'react-native';
import { onAuthStateChanged,signOut } from 'firebase/auth';
import { auth,configured } from './src/services/firebase';
import { ensurePlayer,watchPlayer } from './src/services/players';
import { Button,styles,colors } from './src/components/ui';
import AuthScreen from './src/screens/AuthScreen';
import GameScreen from './src/screens/GameScreen';
import RankingScreen from './src/screens/RankingScreen';
import MultiplayerScreen from './src/screens/MultiplayerScreen';
export default function App(){
 const [user,setUser]=useState(null),[loading,setLoading]=useState(configured),[authBusy,setAuthBusy]=useState(false),[profile,setProfile]=useState(null),[error,setError]=useState(''),[tab,setTab]=useState('game');
 useEffect(()=>{if(!configured)return;return onAuthStateChanged(auth,u=>{setUser(u);setLoading(false);setProfile(null);setTab('game');setError('');});},[]);
 useEffect(()=>{if(!user||authBusy)return;let active=true,unsub;ensurePlayer(user).then(()=>{if(active)unsub=watchPlayer(user.uid,setProfile,e=>setError(e.message));}).catch(e=>{if(active)setError(e.message);});return()=>{active=false;unsub?.();};},[user,authBusy]);
 return <SafeAreaView style={styles.screen}><StatusBar barStyle="light-content" backgroundColor={colors.bg}/>{!configured?<View style={styles.content}><Text style={styles.title}>Configure o Firebase</Text><Text style={styles.label}>Edite src/services/firebase.js com as configurações da aplicação Web no seu projeto Firebase. Veja o README.</Text></View>:loading?<ActivityIndicator color={colors.accent}/>:(!user||authBusy)?<AuthScreen onBusy={setAuthBusy}/>:<><View style={{padding:16,gap:10,borderBottomWidth:1,borderColor:'#354661'}}><View style={styles.row}><Text style={[styles.text,{flex:1}]} numberOfLines={1}>Olá, {profile?.name||user.displayName||'jogador'}</Text><Button secondary title="Sair" onPress={()=>signOut(auth).catch(e=>setError(e.message))}/></View><View style={{flexDirection:'row',gap:8}}><View style={{flex:1}}><Button title="Jogar" secondary={tab!=='game'} onPress={()=>setTab('game')}/></View><View style={{flex:1}}><Button title="Duelo" secondary={tab!=='multi'} onPress={()=>setTab('multi')}/></View><View style={{flex:1}}><Button title="Ranking" secondary={tab!=='ranking'} onPress={()=>setTab('ranking')}/></View></View>{!!error&&<Text style={styles.error}>{error}</Text>}</View><View style={{flex:1,display:tab==='game'?'flex':'none'}}><GameScreen key={user.uid} uid={user.uid} profile={profile}/></View>{tab==='ranking'&&<RankingScreen uid={user.uid}/>} {tab==='multi'&&<MultiplayerScreen uid={user.uid} profile={profile}/>}</>}</SafeAreaView>;
}
