// Fabrique les applis Cross pour Mac et Windows a partir du dossier app
import{packager}from'@electron/packager';import fs from'fs';import path from'path';
const D=process.cwd();
for(const[platform,arch]of[['darwin','arm64'],['darwin','x64'],['win32','x64']]){
  const mac=platform==='darwin',[d]=await packager({dir:D+'/app',out:D+'/sortie',platform,arch,asar:true,overwrite:true,electronVersion:'45.8.2',name:'Cross',appBundleId:'fr.crossjeux.launcher',icon:D+'/app/icone'+(mac?'.icns':'.ico'),appCategoryType:'public.app-category.games',win32metadata:{CompanyName:'Cross',FileDescription:'Cross',ProductName:'Cross'},darwinDarkModeSupport:true,ignore:[/installeur\.json$/]});
  if(!mac){for(const f of fs.readdirSync(d+'/locales'))if(!/^(fr|en-US)\.pak/.test(f))fs.rmSync(d+'/locales/'+f)}
  else for(const r of[d+'/Cross.app/Contents/Resources',d+'/Cross.app/Contents/Frameworks/Electron Framework.framework/Versions/A/Resources'])for(const f of fs.readdirSync(r))if(f.endsWith('.lproj')&&!/^(fr|en|en_US)\.lproj/.test(f))fs.rmSync(r+'/'+f,{recursive:true});
  console.log(path.basename(d))}
