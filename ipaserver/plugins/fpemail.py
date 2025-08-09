from ipaserver.plugins.user import user
from ipalib.parameters import Str
from ipalib import _

takes_params = (
    Str('mailalternateaddress*',
        cli_name='fpemail',
        label=_('Fedora Project email address'),
        doc=_('Fedora Project email address'),
        multivalue=True,
    ),
)

user.takes_params += takes_params