import { useState, useEffect } from "react";
import {
    Paper,
    CardHeader,
    CardContent,
    TextField,
    Button,
    CircularProgress,
    Alert,
    Typography,
    Grid,
    Stack
} from "@mui/material";
import * as api from "../util/api";

const ChatList = (props) => {

    const [matches, setMatches] = useState([]);
    const [loaded, setLoaded] = useState(false);

    useEffect(() => {
        const loadMatches = async () => {
            let username = JSON.parse(sessionStorage.getItem("userInfo")).email;
            let result = await api.chatroom.getUserChatRooms(username);
            setMatches(result);
        }
        loadMatches();
        setLoaded(true);
        console.log(matches)
    }, []);

    const getRoomName = (name,fancyRoomName,object) => {
        var useName;
        var theirName;
        var roomName = name;
        var seller = false;
        var product = object.product;
        var buyer = object.buyer;
        var theirEmail;
        let userName = JSON.parse(sessionStorage.getItem("userInfo")).email;
        if(userName == object.seller){
            useName = object.sellerName;
            theirName = object.buyerName;
            theirEmail = object.buyer;
            seller = true;
        }
        else {
            useName = object.buyerName;
            theirName = object.sellerName;
            theirEmail = object.seller;
        }
        return {roomName, userName,fancyRoomName,useName,theirName,seller,product,buyer,theirEmail};
    }
    
    return (<>
        <Paper elevation={4} sx={{ marginTop: "0.5em"}}>
            <CardHeader title="Product Messages" />
            {!loaded && (
            <CardContent alignItems="center" spacing={2} sx={{ py: 6 }}>
                <CircularProgress />
                <Typography color="text.secondary">
                    Loading conversations…
                </Typography>
            </CardContent>
            )}
        
            
            {(matches === null || matches.length == 0) && 
                <Paper elevation={5} sx={{ marginTop: "0.5em",marginLeft: "0.5em", marginRight: "0.5em" }}>
                    <CardHeader title={"You have no ongoing conversations"}  />
                    <CardContent>
                        <Button fullWidth variant="contained"
                        onClick={() => window.location.href = '/' }
                        >
                        Try Visiting the Shop
                    </Button>
                    </CardContent>
                </Paper>
            }
            <Grid container spacing={2} padding={2}>
            {matches != null && matches.map(function(object,i){
 	           return <Grid size={6}><Paper key={i} elevation={4} sx={{ marginTop: "0.5em" }}>
                <CardHeader title={object.roomName}  />
                <CardContent>
                <Button object={object}fullWidth variant="contained"
                    onClick={() => props.joinRoom(getRoomName(object._id,object.roomName,object))}
                >
                    Chat
                </Button>
            </CardContent>
        </Paper>
        </Grid>
	         })}
             </Grid>
        </Paper>
    </>);
};

export default ChatList;