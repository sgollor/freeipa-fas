define([
  'freeipa/phases',
  'freeipa/user'],
  function(phases, user_mod) {
  //helper function
  function get_item(array, attr, value) {
  for (var i=0,l=array.length; i<l; i++) {
  if (array[i][attr] === value) return array[i];
  }
  return null;
  }
  var fpemail_plugin = {};
  // adds 'fpEmailAddress' field into user details facet
  fpemail_plugin.add_fpemail_pre_op = function() {
  var facet = get_item(user_mod.entity_spec.facets, '$type', 'details');
  var section = get_item(facet.sections, 'name', 'contact');
  section.fields.push({
  $type: 'multivalued',
  name: 'mailalternateaddress',
  label: 'Fedora Project email address'
  });
  return true;
  };
  phases.on('customization', fpemail_plugin.add_fpemail_pre_op);
  return fpemail_plugin;
  });