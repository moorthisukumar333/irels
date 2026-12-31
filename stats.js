/* IRELS article counts. Downloads: Zenodo. Citations: OpenCitations and DataCite. */
(function(){
  function get(u){return fetch(u).then(function(r){if(!r.ok)throw 0;return r.json();}).catch(function(){return null;});}
  document.querySelectorAll('[data-doi]').forEach(function(box){
    var doi=box.getAttribute('data-doi'), id=doi.split('zenodo.')[1];
    function put(k,n){var e=box.querySelector('[data-'+k+']'); if(e&&typeof n==='number'&&isFinite(n)) e.textContent=n.toLocaleString('en-IN');}
    if(id) get('https://zenodo.org/api/records/'+id).then(function(j){ if(j&&j.stats) put('dl',j.stats.downloads); });
    Promise.all([get('https://opencitations.net/index/api/v2/citation-count/doi:'+doi),get('https://api.datacite.org/dois/'+doi)]).then(function(r){
      var a=[]; if(r[0]&&r[0][0]) a.push(Number(r[0][0].count)); if(r[1]&&r[1].data) a.push(Number(r[1].data.attributes.citationCount));
      if(a.length) put('ct',Math.max.apply(null,a));
    });
  });
})();
